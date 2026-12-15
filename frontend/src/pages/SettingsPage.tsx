import { useState, useEffect, ReactNode } from 'react';
import { AppHeader } from '../components/layout/AppHeader';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  CreditCard,
  Mail,
  User,
  Shield,
  Loader2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  LogOut,
  AtSign,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { PageWrapper } from '../components/layout/PageWrapper';
import { PageHeader, PrimaryButton } from '../components/ui/PageHeader';

interface PaymentInfo {
  upi_id: string;
  venmo_handle: string;
  paypal_email: string;
  preferred_method: string;
}

const paymentMethods = [
  { key: 'upi', label: 'UPI', icon: Smartphone },
  { key: 'venmo', label: 'Venmo', icon: Wallet },
  { key: 'paypal', label: 'PayPal', icon: AtSign },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Section({
  index,
  icon,
  title,
  description,
  children,
  tone = 'green',
}: {
  index: number;
  icon: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: 'green' | 'red';
}) {
  return (
    <motion.section
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 hover:border-[#4ADE80]/30 hover:shadow-[0_14px_36px_-20px_rgba(16,24,40,0.22)]"
    >
      <header className="flex items-start gap-3 border-b border-[#EEF2F0] px-6 py-4">
        <span
          className={`mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
            tone === 'red' ? 'bg-red-50 text-red-500 ring-red-100' : 'bg-[#F0FDF4] text-[#16a34a] ring-[#BBF7D0]'
          }`}
        >
          {icon}
        </span>
        <div>
          <h2 className="text-[15px] font-semibold tracking-tight text-[#2D3748]">{title}</h2>
          {description && <p className="mt-0.5 text-xs text-[#718096]">{description}</p>}
        </div>
      </header>
      <div className="px-6 py-5">{children}</div>
    </motion.section>
  );
}

function Field({
  label,
  icon,
  ...inputProps
}: { label: string; icon: ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-[#4A5568]">{label}</span>
      <span className="group/field relative block">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0AEC0] transition-colors group-focus-within/field:text-[#16a34a]">
          {icon}
        </span>
        <input
          {...inputProps}
          className="w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] py-2.5 pl-10 pr-4 text-sm text-[#2D3748] placeholder-[#A0AEC0] transition-all duration-200 hover:border-[#CBD5E0] focus:border-[#4ADE80] focus:bg-white focus:shadow-[0_0_0_4px_rgba(74,222,128,0.12)] focus:outline-none"
        />
      </span>
    </label>
  );
}

export function SettingsPage() {
  const { user, logout } = useAuth();

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    upi_id: '',
    venmo_handle: '',
    paypal_email: '',
    preferred_method: 'upi',
  });
  const [loadingPayment, setLoadingPayment] = useState(true);
  const [savingPayment, setSavingPayment] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await api.get<{ paymentInfo: Record<string, string | null> | null }>('/api/payments/user-payment-info');
        if (data.paymentInfo) {
          setPaymentInfo({
            upi_id: data.paymentInfo.upi_id || '',
            venmo_handle: data.paymentInfo.venmo_handle || '',
            paypal_email: data.paymentInfo.paypal_email || '',
            preferred_method: data.paymentInfo.preferred_payment || 'upi',
          });
        }
      } catch {
        // First time user, keep defaults
      } finally {
        setLoadingPayment(false);
      }
    }
    load();
  }, []);

  const savePaymentInfo = async () => {
    setSavingPayment(true);
    try {
      // The API expects camelCase keys
      await api.put('/api/payments/user-payment-info', {
        upiId: paymentInfo.upi_id.trim(),
        venmoHandle: paymentInfo.venmo_handle.trim(),
        paypalEmail: paymentInfo.paypal_email.trim(),
        preferredPayment: paymentInfo.preferred_method,
      });
      toast.success('Payment info saved!');
    } catch {
      toast.error('Failed to save payment info');
    } finally {
      setSavingPayment(false);
    }
  };

  const revokeGmail = async () => {
    try {
      await api.delete('/api/auth/gmail-access');
      toast.success('Gmail access revoked');
      window.location.reload();
    } catch {
      toast.error('Failed to revoke Gmail access');
    }
  };

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />
        <main className="mx-auto max-w-3xl px-6 pb-24 pt-8 md:pb-12">
          <PageHeader title="Settings" subtitle="Manage your profile, payment details and connections." />

          <div className="space-y-5">
            {/* Profile — hero style card */}
            <motion.section
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 hover:border-[#4ADE80]/30 hover:shadow-[0_14px_36px_-20px_rgba(16,24,40,0.22)]"
            >
              <div className="h-20 bg-gradient-to-r from-[#DCFCE7] via-[#F0FDF4] to-white" />
              <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div className="-mt-10 flex items-end gap-4">
                  <div className="rounded-full p-1 bg-white shadow-md transition-transform duration-300 group-hover:scale-105">
                    <Avatar name={user?.name || 'User'} avatarUrl={user?.avatarUrl} size="lg" />
                  </div>
                  <div className="pb-1">
                    <p className="text-lg font-semibold tracking-tight text-[#2D3748]">{user?.name}</p>
                    <p className="text-sm text-[#718096]">{user?.email}</p>
                  </div>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F7F9F7] px-3 py-1 text-xs font-medium text-[#4A5568] ring-1 ring-[#E2E8F0]">
                  <User className="h-3.5 w-3.5 text-[#16a34a]" />
                  Managed by Google account
                </span>
              </div>
            </motion.section>

            {/* Payment Methods */}
            <Section
              index={1}
              icon={<CreditCard className="h-4 w-4" />}
              title="Payment Methods"
              description="Add your payment info so group members can pay you easily."
            >
              {loadingPayment ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-[#16a34a]" />
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="UPI ID"
                      icon={<Smartphone className="h-4 w-4" />}
                      type="text"
                      value={paymentInfo.upi_id}
                      onChange={(e) => setPaymentInfo((prev) => ({ ...prev, upi_id: e.target.value }))}
                      placeholder="yourname@upi"
                    />
                    <Field
                      label="Venmo handle"
                      icon={<Wallet className="h-4 w-4" />}
                      type="text"
                      value={paymentInfo.venmo_handle}
                      onChange={(e) => setPaymentInfo((prev) => ({ ...prev, venmo_handle: e.target.value }))}
                      placeholder="@username"
                    />
                  </div>
                  <Field
                    label="PayPal email"
                    icon={<AtSign className="h-4 w-4" />}
                    type="email"
                    value={paymentInfo.paypal_email}
                    onChange={(e) => setPaymentInfo((prev) => ({ ...prev, paypal_email: e.target.value }))}
                    placeholder="email@example.com"
                  />

                  <div>
                    <span className="mb-2 block text-xs font-medium text-[#4A5568]">Preferred method</span>
                    <div className="grid grid-cols-3 gap-2">
                      {paymentMethods.map((m) => {
                        const selected = paymentInfo.preferred_method === m.key;
                        return (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => setPaymentInfo((prev) => ({ ...prev, preferred_method: m.key }))}
                            className={`relative flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                              selected
                                ? 'border-[#4ADE80] bg-[#F0FDF4] text-[#16a34a] shadow-[0_0_0_4px_rgba(74,222,128,0.12)]'
                                : 'border-[#E2E8F0] bg-white text-[#718096] hover:-translate-y-0.5 hover:border-[#CBD5E0] hover:text-[#2D3748] hover:shadow-sm'
                            }`}
                          >
                            <m.icon className="h-4 w-4" />
                            {m.label}
                            {selected && <CheckCircle2 className="absolute right-2 top-2 h-3.5 w-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end border-t border-[#EEF2F0] pt-4">
                    <PrimaryButton
                      onClick={savePaymentInfo}
                      disabled={savingPayment}
                      icon={savingPayment ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}
                      label={savingPayment ? 'Saving…' : 'Save payment info'}
                    />
                  </div>
                </div>
              )}
            </Section>

            {/* Gmail Connection */}
            <Section
              index={2}
              icon={<Mail className="h-4 w-4" />}
              title="Gmail Connection"
              description="SubSplit reads billing emails to detect subscriptions and charges."
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {user?.gmailConnected ? (
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#F0FDF4] px-3 py-1.5 text-sm font-medium text-[#16a34a] ring-1 ring-[#BBF7D0]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
                    </span>
                    Connected
                  </span>
                ) : (
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-sm font-medium text-red-500 ring-1 ring-red-100">
                    <XCircle className="h-4 w-4" />
                    Not connected
                  </span>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => api.auth.googleLogin()}
                    className="group/btn inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#4A5568] transition-all hover:-translate-y-0.5 hover:border-[#4ADE80]/50 hover:text-[#16a34a] hover:shadow-sm"
                  >
                    <RefreshCw className="h-4 w-4 transition-transform duration-500 group-hover/btn:rotate-180" />
                    {user?.gmailConnected ? 'Reconnect' : 'Connect Gmail'}
                  </button>
                  {user?.gmailConnected && (
                    <button
                      onClick={revokeGmail}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2 text-sm font-medium text-red-500 transition-all hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-100 hover:shadow-sm"
                    >
                      Revoke access
                    </button>
                  )}
                </div>
              </div>
            </Section>

            {/* Account */}
            <Section index={3} icon={<Shield className="h-4 w-4" />} title="Account" description="Sign out of SubSplit on this device." tone="red">
              <button
                onClick={logout}
                className="group/btn inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-500 transition-all hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-100 hover:shadow-[0_8px_20px_-10px_rgba(239,68,68,0.45)]"
              >
                <LogOut className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                Sign out
              </button>
            </Section>
          </div>
        </main>
      </div>
    </PageWrapper>
  );
}
