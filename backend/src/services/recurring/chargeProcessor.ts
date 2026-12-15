import { supabaseAdmin } from '../../utils/supabase.js';
import { updateGroupBalances } from '../balance/balanceUpdater.js';
import { ParsedSubscription } from '../../utils/emailParser.js';
import { generateFingerprint } from '../parser/fingerprintGenerator.js';
import { notifyChargeDetected } from '../notification/notificationService.js';

export interface RecordedCharge {
  subscriptionId: string;
  serviceName: string;
  amount: number;
  currency: string;
  balancesUpdated: boolean;
}

/**
 * Called after an inbox scan with every billing email that was parsed.
 * For each ACTIVE subscription the user already has, takes the newest matching
 * email and records it as a charge — but only if:
 *   - that email (Gmail message id) was never recorded before, and
 *   - it is newer than the subscription's last recorded charge.
 * So one email = one charge = one notification, and old emails from the
 * 6-month scan window are not turned into a pile of past charges.
 */
export async function recordDetectedCharges(
  userId: string,
  parsedEmails: ParsedSubscription[],
): Promise<RecordedCharge[]> {
  if (parsedEmails.length === 0) return [];

  const { data: activeSubs, error } = await supabaseAdmin
    .from('subscriptions')
    .select('*')
    .eq('owner_id', userId)
    .eq('status', 'active');

  if (error || !activeSubs || activeSubs.length === 0) return [];

  // Match each email to an active subscription and keep the newest email per subscription
  const latestBySub = new Map<string, { sub: any; parsed: ParsedSubscription }>();

  for (const parsed of parsedEmails) {
    const sub = activeSubs.find(
      (s: any) =>
        s.fingerprint === parsed.fingerprint ||
        (s.service_name.toLowerCase() === parsed.serviceName.toLowerCase() &&
          Number(s.amount) === parsed.amount),
    );
    if (!sub) continue;

    const current = latestBySub.get(sub.id);
    if (!current || parsed.billingDate > current.parsed.billingDate) {
      latestBySub.set(sub.id, { sub, parsed });
    }
  }

  const recorded: RecordedCharge[] = [];

  for (const { sub, parsed } of latestBySub.values()) {
    try {
      // Not newer than what we already know about → nothing to do
      if (sub.last_charged_at && parsed.billingDate <= new Date(sub.last_charged_at)) continue;

      // This exact email was already recorded → nothing to do
      const { data: alreadyRecorded } = await supabaseAdmin
        .from('charge_events')
        .select('id')
        .eq('subscription_id', sub.id)
        .eq('email_message_id', parsed.emailMessageId)
        .limit(1);

      if (alreadyRecorded && alreadyRecorded.length > 0) continue;

      const { data: chargeEvent, error: insertError } = await supabaseAdmin
        .from('charge_events')
        .insert({
          subscription_id: sub.id,
          amount: parsed.amount,
          currency: parsed.currency,
          charged_at: parsed.billingDate.toISOString(),
          email_message_id: parsed.emailMessageId,
          email_subject: parsed.emailSubject,
          email_sender: parsed.senderEmail,
          fingerprint_match: parsed.confidence,
          auto_matched: true,
          processed: false,
        })
        .select()
        .single();

      if (insertError || !chargeEvent) {
        console.error(`Failed to record charge for ${sub.service_name}:`, insertError);
        continue;
      }

      await supabaseAdmin
        .from('subscriptions')
        .update({
          last_charged_at: parsed.billingDate.toISOString(),
          charge_count: (sub.charge_count || 0) + 1,
          updated_at: new Date().toISOString(),
        })
        .eq('id', sub.id);

      let balancesUpdated = false;
      if (sub.group_id) {
        await updateGroupBalances(sub, chargeEvent);
        balancesUpdated = true;
      }

      // One notification per recorded charge (also notifies group members)
      await notifyChargeDetected(
        userId,
        sub.service_name,
        parsed.amount,
        parsed.currency,
        sub.group_id || undefined,
        sub.id,
      );

      recorded.push({
        subscriptionId: sub.id,
        serviceName: sub.service_name,
        amount: parsed.amount,
        currency: parsed.currency,
        balancesUpdated,
      });
    } catch (err) {
      console.error(`Failed to process charge for ${sub.service_name}:`, err);
    }
  }

  return recorded;
}

/**
 * Called when a new billing email is matched to an EXISTING active subscription.
 * This is the bridge between Phase 2 (email detection) and Phase 4 (balance updates).
 */
export async function processMatchedCharge(
  userId: string,
  parsed: ParsedSubscription
): Promise<{ chargeEventId: string; balancesUpdated: boolean }> {
  
  // 1. Find the matching active subscription
  const { data: subscription } = await supabaseAdmin
    .from('subscriptions')
    .select('*')
    .eq('owner_id', userId)
    .eq('fingerprint', parsed.fingerprint)
    .eq('status', 'active')
    .single();

  if (!subscription) {
    throw new Error('No matching active subscription found');
  }

  // 2. Check for price change (>5% difference)
  const priceChanged = Math.abs(subscription.amount - parsed.amount) / subscription.amount > 0.05;

  // 3. Record the charge event
  const { data: chargeEvent, error } = await supabaseAdmin
    .from('charge_events')
    .insert({
      subscription_id: subscription.id,
      amount: parsed.amount,
      currency: parsed.currency,
      charged_at: parsed.billingDate.toISOString(),
      email_message_id: parsed.emailMessageId,
      email_subject: parsed.emailSubject,
      email_sender: parsed.senderEmail,
      fingerprint_match: parsed.confidence,
      auto_matched: true,
      processed: false,
    })
    .select()
    .single();

  if (error || !chargeEvent) {
    throw new Error('Failed to record charge event');
  }

  // 4. Update subscription tracking
  await supabaseAdmin
    .from('subscriptions')
    .update({
      last_charged_at: parsed.billingDate.toISOString(),
      charge_count: (subscription.charge_count || 0) + 1,
      updated_at: new Date().toISOString(),
    })
    .eq('id', subscription.id);

  // 5. If price changed significantly, DON'T auto-update balances - flag for review
  if (priceChanged) {
    return { chargeEventId: chargeEvent.id, balancesUpdated: false };
  }

  // 6. Update balances for all group members (if assigned to a group)
  if (subscription.group_id) {
    await updateGroupBalances(subscription, chargeEvent);
    return { chargeEventId: chargeEvent.id, balancesUpdated: true };
  }

  return { chargeEventId: chargeEvent.id, balancesUpdated: false };
}
