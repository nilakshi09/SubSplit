import { getGmailClient, extractEmailBody, getHeader } from './gmailClient.js';
import { parseEmail, ParsedSubscription } from '../../utils/emailParser.js';
import { supabaseAdmin } from '../../utils/supabase.js';
import { recordDetectedCharges, RecordedCharge } from '../recurring/chargeProcessor.js';

const BILLING_QUERY = [
  'subject:(receipt OR invoice OR payment OR billing OR subscription OR charge OR renewal OR "payment confirmation" OR "order confirmation" OR netflix OR spotify OR amazon OR "amount charged" OR "thank you for your payment")',
  'NOT subject:(shipping OR delivered OR "out for delivery")',
  'newer_than:6m',
].join(' ');

export async function scanInbox(userId: string): Promise<{
  detected: ParsedSubscription[];
  newlyAdded: ParsedSubscription[];
  chargesRecorded: RecordedCharge[];
  total: number;
  errors: number;
}> {
  const { gmail } = await getGmailClient(userId);
  const detected: ParsedSubscription[] = [];
  let errors = 0;

  // 1. Search for billing emails
  const listResponse = await gmail.users.messages.list({
    userId: 'me',
    q: BILLING_QUERY,
    maxResults: 100,
  });

  const messages = listResponse.data.messages || [];

  // 2. Process each message
  for (const msg of messages) {
    try {
      const fullMsg = await gmail.users.messages.get({
        userId: 'me',
        id: msg.id!,
        format: 'full',
      });

      const message = fullMsg.data as any;
      const body = extractEmailBody(message);
      const senderEmail = getHeader(message, 'from');
      const subject = getHeader(message, 'subject');
      const emailDate = new Date(parseInt(message.internalDate));
      const messageId = message.id;

      const parsed = parseEmail(body, senderEmail, subject, emailDate, messageId);

      if (parsed) {
        detected.push(parsed);
      }
    } catch {
      errors++;
    }
  }

  // 3. Deduplicate by fingerprint (keep highest confidence)
  const deduped = deduplicateByFingerprint(detected);

  // 4. Save as pending subscriptions (skip already existing)
  const newlyAdded = await savePendingSubscriptions(userId, deduped);

  // 5. Billing emails for subscriptions the user already has active = a new charge.
  //    Each email is recorded at most once (and a notification is sent once).
  const chargesRecorded = await recordDetectedCharges(userId, detected);

  return { detected: deduped, newlyAdded, chargesRecorded, total: messages.length, errors };
}

function deduplicateByFingerprint(parsed: ParsedSubscription[]): ParsedSubscription[] {
  const map = new Map<string, ParsedSubscription>();
  for (const p of parsed) {
    const existing = map.get(p.fingerprint);
    if (!existing || p.confidence > existing.confidence) {
      map.set(p.fingerprint, p);
    }
  }
  return Array.from(map.values());
}

/**
 * Saves detected subscriptions as 'pending' and returns only the ones that were
 * actually inserted. Anything the user already has (any status, including
 * archived/dismissed) is skipped, so the same email never produces a new row.
 */
async function savePendingSubscriptions(
  userId: string,
  parsed: ParsedSubscription[],
): Promise<ParsedSubscription[]> {
  const inserted: ParsedSubscription[] = [];

  for (const p of parsed) {
    // Already tracked with the same fingerprint?
    const { data: byFingerprint } = await supabaseAdmin
      .from('subscriptions')
      .select('id')
      .eq('owner_id', userId)
      .eq('fingerprint', p.fingerprint)
      .limit(1);

    if (byFingerprint && byFingerprint.length > 0) continue;

    // Already tracked under the same service + amount (e.g. added manually)?
    const { data: bySameService } = await supabaseAdmin
      .from('subscriptions')
      .select('id')
      .eq('owner_id', userId)
      .ilike('service_name', p.serviceName)
      .eq('amount', p.amount)
      .limit(1);

    if (bySameService && bySameService.length > 0) continue;

    const { error } = await supabaseAdmin.from('subscriptions').insert({
      owner_id: userId,
      service_name: p.serviceName,
      service_icon: p.serviceIcon,
      amount: p.amount,
      currency: p.currency,
      // DB only allows monthly/quarterly/semi_annual/annual — a single email
      // can't tell us the cycle, so default to monthly until the user edits it.
      frequency: p.frequency === 'unknown' ? 'monthly' : p.frequency,
      billing_day: p.billingDate.getDate(),
      fingerprint: p.fingerprint,
      sender_email: p.senderEmail,
      status: 'pending',
      confidence: p.confidence,
      last_charged_at: p.billingDate.toISOString(),
    });

    if (error) {
      console.error(`Failed to save detected subscription ${p.serviceName}:`, error);
      continue;
    }

    inserted.push(p);
  }

  return inserted;
}

export async function processNewEmail(
  userId: string,
  messageId: string
): Promise<ParsedSubscription | null> {
  const { gmail } = await getGmailClient(userId);

  const fullMsg = await gmail.users.messages.get({
    userId: 'me',
    id: messageId,
    format: 'full',
  });

  const message = fullMsg.data as any;
  const body = extractEmailBody(message);
  const senderEmail = getHeader(message, 'from');
  const subject = getHeader(message, 'subject');
  const emailDate = new Date(parseInt(message.internalDate));

  const parsed = parseEmail(body, senderEmail, subject, emailDate, messageId);
  if (!parsed) return null;

  // Check if matches existing subscription
  const { data: existing } = await supabaseAdmin
    .from('subscriptions')
    .select('id, status, amount')
    .eq('owner_id', userId)
    .eq('fingerprint', parsed.fingerprint)
    .single();

  if (existing && existing.status === 'active') {
    // Record charge event
    await supabaseAdmin.from('charge_events').insert({
      subscription_id: existing.id,
      amount: parsed.amount,
      currency: parsed.currency,
      charged_at: parsed.billingDate.toISOString(),
      email_message_id: messageId,
      email_subject: parsed.emailSubject,
      email_sender: parsed.senderEmail,
      fingerprint_match: parsed.confidence,
      auto_matched: true,
      processed: false,
    });

    // Update last_charged_at and charge_count
    await supabaseAdmin
      .from('subscriptions')
      .update({
        last_charged_at: parsed.billingDate.toISOString(),
        charge_count: existing.amount,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id);
  } else if (!existing) {
    // New subscription detected
    await savePendingSubscriptions(userId, [parsed]);
  }

  return parsed;
}
