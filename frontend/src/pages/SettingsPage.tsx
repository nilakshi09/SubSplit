import { useState, useEffect } from 'react';
import { AppHeader } from '../components/layout/AppHeader';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { CreditCard, Mail, User, Shield, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Avatar } from '../components/ui/Avatar';
import { PageWrapper } from '../components/layout/PageWrapper';

interface PaymentInfo {
  upi_id: string;
  venmo_handle: string;
  paypal_email: string;
  preferred_method: string;
}

const paymentMethods = [
  { key: 'upi', label: 'UPI' },
  { key: 'venmo', label: 'Venmo' },
  { key: 'paypal', label: 'PayPal' },
] as const;

export function SettingsPage() {
  const { user, logout } = useAuth();

  // Payment info state
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    upi_id: '',
    venmo_handle: '',
    paypal_email: '',
    preferred_method: 'upi',
  });
  const [loadingPayment, setLoadingPayment] = useState(true);
  const [savingPayment, setSavingPayment] = useState(false);

  // Load payment info on mount
  useEffect(() => {
    async function load() {
      try {
        const data = await api.get<{ paymentInfo: PaymentInfo }>('/api/payments/user-payment-info');
        if (data.paymentInfo) {
          setPaymentInfo({
            upi_id: data.paymentInfo.upi_id || '',
            venmo_handle: data.paymentInfo.venmo_handle || '',
            paypal_email: data.paymentInfo.paypal_email || '',
            preferred_method: data.paymentInfo.preferred_method || 'upi',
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
      await api.put('/api/payments/user-payment-info', paymentInfo);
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

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.4, ease: "easeOut" as const },
    }),
  };

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />
        <main className="max-w-2xl mx-auto px-6 py-8 pb-20 md:pb-8">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-[#2D3748] mb-8"
        >Settings</motion.h1>

        <div className="space-y-6">
          {/* Profile Section */}
          <motion.div
            custom={0}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ boxShadow: '0 0 0 1px rgba(74,222,128,0.2), 0 8px 25px rgba(0,0,0,0.05)' }}
            className="card-premium p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <User className="w-5 h-5 text-[#16a34a]" />
              <h2 className="text-[#2D3748] font-semibold text-lg">Profile</h2>
            </div>
            <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.05, boxShadow: '0 0 0 4px rgba(74,222,128,0.2)' }} className="rounded-full">
                <Avatar name={user?.name || 'User'} avatarUrl={user?.avatarUrl} size="lg" className="ring-2 ring-white/10" />
              </motion.div>
              <div>
                <p className="text-[#2D3748] font-medium text-lg">{user?.name}</p>
                <p className="text-[#718096] text-sm">{user?.email}</p>
                <p className="text-[#718096] text-xs mt-1">Managed by Google account</p>
              </div>
            </div>
          </motion.div>

          {/* Payment Methods Section */}
          <motion.div
            custom={1}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ boxShadow: '0 0 0 1px rgba(74,222,128,0.2), 0 8px 25px rgba(0,0,0,0.05)' }}
            className="card-premium p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-1">
              <CreditCard className="w-5 h-5 text-[#16a34a]" />
              <h2 className="text-[#2D3748] font-semibold text-lg">Payment Methods</h2>
            </div>
            <p className="text-[#718096] text-sm mb-5">
              Add your payment info so group members can pay you easily
            </p>

            {loadingPayment ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 text-[#16a34a] animate-spin" />
              </div>
            ) : (
              <div className="space-y-4">
                {/* UPI ID */}
                <div>
                  <label className="text-[#718096] text-xs font-medium uppercase tracking-wider mb-1.5 block">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={paymentInfo.upi_id}
                    onChange={e => setPaymentInfo(prev => ({ ...prev, upi_id: e.target.value }))}
                    placeholder="yourname@upi"
                    className="w-full bg-[#F7F9F7] border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#2D3748] text-sm placeholder-gray-600 focus:outline-none focus:border-[#4ADE80] focus:bg-white focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                  />
                </div>

                {/* Venmo Handle */}
                <div>
                  <label className="text-[#718096] text-xs font-medium uppercase tracking-wider mb-1.5 block">
                    Venmo Handle
                  </label>
                  <input
                    type="text"
                    value={paymentInfo.venmo_handle}
                    onChange={e => setPaymentInfo(prev => ({ ...prev, venmo_handle: e.target.value }))}
                    placeholder="@username"
                    className="w-full bg-[#F7F9F7] border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#2D3748] text-sm placeholder-gray-600 focus:outline-none focus:border-[#4ADE80] focus:bg-white focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                  />
                </div>

                {/* PayPal Email */}
                <div>
                  <label className="text-[#718096] text-xs font-medium uppercase tracking-wider mb-1.5 block">
                    PayPal Email
                  </label>
                  <input
                    type="email"
                    value={paymentInfo.paypal_email}
                    onChange={e => setPaymentInfo(prev => ({ ...prev, paypal_email: e.target.value }))}
                    placeholder="email@example.com"
                    className="w-full bg-[#F7F9F7] border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#2D3748] text-sm placeholder-gray-600 focus:outline-none focus:border-[#4ADE80] focus:bg-white focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                  />
                </div>

                {/* Preferred Method */}
                <div>
                  <label className="text-[#718096] text-xs font-medium uppercase tracking-wider mb-2 block">
                    Preferred Method
                  </label>
                  <div className="flex gap-2">
                    {paymentMethods.map(m => (
                      <motion.button
                        key={m.key}
                        onClick={() => setPaymentInfo(prev => ({ ...prev, preferred_method: m.key }))}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                          paymentInfo.preferred_method === m.key
                            ? 'bg-teal-500/15 text-[#16a34a] border border-[#4ADE80]/50'
                            : 'bg-[#F7F7F5] text-[#718096] border border-[#E2E8F0] hover:border-white/20'
                        }`}
                      >
                        {m.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Save Button */}
                <motion.button
                  onClick={savePaymentInfo}
                  disabled={savingPayment}
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(74,222,128,0.3)' }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full mt-2 bg-[#4ADE80] hover:bg-teal-400 disabled:opacity-50 text-[#2D3748] font-semibold py-2.5 px-4 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {savingPayment && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Payment Info
                </motion.button>
              </div>
            )}
          </motion.div>

          {/* Gmail Connection Section */}
          <motion.div
            custom={2}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ boxShadow: '0 0 0 1px rgba(74,222,128,0.2), 0 8px 25px rgba(0,0,0,0.05)' }}
            className="card-premium p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Mail className="w-5 h-5 text-[#16a34a]" />
              <h2 className="text-[#2D3748] font-semibold text-lg">Gmail Connection</h2>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {user?.gmailConnected ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm font-medium">Connected</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-red-400" />
                    <span className="text-red-400 text-sm font-medium">Not connected</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => api.auth.googleLogin()}
                className="px-4 py-2 bg-[#F7F7F5] text-[#718096] hover:text-[#2D3748] text-sm font-medium rounded-lg border border-[#E2E8F0] hover:border-white/20 transition-all cursor-pointer"
              >
                Reconnect Gmail
              </button>
              {user?.gmailConnected && (
                <button
                  onClick={revokeGmail}
                  className="px-4 py-2 bg-red-500/10 text-red-400 hover:text-red-300 text-sm font-medium rounded-lg border border-red-500/20 hover:border-red-500/30 transition-all cursor-pointer"
                >
                  Revoke Access
                </button>
              )}
            </div>
          </motion.div>

          {/* Account Section */}
          <motion.div
            custom={3}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ boxShadow: '0 0 0 1px rgba(74,222,128,0.2), 0 8px 25px rgba(0,0,0,0.05)' }}
            className="card-premium p-6 mb-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <Shield className="w-5 h-5 text-[#16a34a]" />
              <h2 className="text-[#2D3748] font-semibold text-lg">Account</h2>
            </div>

            <motion.button
              onClick={logout}
              whileHover={{ scale: 1.02, boxShadow: '0 4px 15px rgba(239,68,68,0.15)' }}
              whileTap={{ scale: 0.97 }}
              className="px-4 py-2.5 bg-red-500/10 text-red-400 hover:text-red-300 text-sm font-semibold rounded-lg border border-red-500/20 hover:border-red-500/30 transition-all cursor-pointer"
            >
              Sign Out
            </motion.button>
          </motion.div>
        </div>
        </main>
      </div>
    </PageWrapper>
  );
}
