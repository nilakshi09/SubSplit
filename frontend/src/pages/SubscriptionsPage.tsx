import { useEffect, useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CreditCard, TrendingUp, CalendarRange, Clock } from 'lucide-react';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { SubscriptionCard } from '../components/subscriptions/SubscriptionCard';
import { SubscriptionDetail } from '../components/subscriptions/SubscriptionDetail';
import { AddSubscriptionForm } from '../components/subscriptions/AddSubscriptionForm';
import { Skeleton } from '../components/ui/Skeleton';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';
import { PageHeader, PrimaryButton } from '../components/ui/PageHeader';
import { formatMoney, toMonthly } from '../lib/currency';

type FilterTab = 'all' | 'active' | 'pending' | 'archived';

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'pending', label: 'Pending' },
  { key: 'archived', label: 'Archived' },
];

const EMPTY_MESSAGES: Record<FilterTab, { title: string; description: string }> = {
  all: { title: 'No subscriptions yet', description: 'Add your first subscription to start tracking your spending.' },
  active: { title: 'No active subscriptions', description: 'Your active subscriptions will appear here.' },
  pending: { title: 'No pending subscriptions', description: 'Detected subscriptions awaiting confirmation will appear here.' },
  archived: { title: 'No archived subscriptions', description: 'Cancelled or archived subscriptions will appear here.' },
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const } },
};

function SummaryTile({ icon, label, value, accent }: { icon: ReactNode; label: string; value: ReactNode; accent?: boolean }) {
  return (
    <div className="group flex items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4ADE80]/40 hover:shadow-[0_14px_32px_-18px_rgba(34,197,94,0.35)]">
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-[#718096]">{label}</p>
        <p className={`text-xl font-bold tracking-tight tabular-nums ${accent ? 'text-[#16a34a]' : 'text-[#2D3748]'}`}>{value}</p>
      </div>
    </div>
  );
}

export function SubscriptionsPage() {
  const { subscriptions, isLoading: loading, fetchSubscriptions } = useSubscriptions();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [selectedSubscription, setSelectedSubscription] = useState<any | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const matchesFilter = (sub: any, filter: FilterTab) => {
    switch (filter) {
      case 'active':
        return sub.status === 'active';
      case 'pending':
        return sub.status === 'pending';
      case 'archived':
        return sub.status === 'archived' || sub.status === 'cancelled';
      default:
        return true;
    }
  };

  const filteredSubscriptions = subscriptions.filter((sub: any) => matchesFilter(sub, activeFilter));

  const activeSubscriptions = subscriptions.filter((sub: any) => sub.status === 'active');
  const pendingCount = subscriptions.filter((sub: any) => sub.status === 'pending').length;
  const totalMonthlySpend = activeSubscriptions.reduce(
    (sum: number, sub: any) => sum + toMonthly(Number(sub.amount), sub.frequency),
    0
  );
  const primaryCurrency = activeSubscriptions.length > 0 ? activeSubscriptions[0].currency : 'INR';

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />

        <main className="mx-auto max-w-6xl px-6 pb-24 pt-8 md:pb-12">
          <PageHeader
            title="My Subscriptions"
            subtitle="Everything you pay for, in one place."
            action={{ label: 'Add Subscription', icon: <Plus className="h-4 w-4" />, onClick: () => setShowAddForm(true) }}
          />

          {/* Summary tiles */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <motion.div variants={staggerItem}>
              <SummaryTile icon={<TrendingUp className="h-5 w-5" />} label="Monthly spend" value={formatMoney(totalMonthlySpend, primaryCurrency, 2)} accent />
            </motion.div>
            <motion.div variants={staggerItem}>
              <SummaryTile icon={<CalendarRange className="h-5 w-5" />} label="Yearly estimate" value={formatMoney(totalMonthlySpend * 12, primaryCurrency)} />
            </motion.div>
            <motion.div variants={staggerItem}>
              <SummaryTile icon={<CreditCard className="h-5 w-5" />} label="Active" value={activeSubscriptions.length} />
            </motion.div>
            <motion.div variants={staggerItem}>
              <SummaryTile icon={<Clock className="h-5 w-5" />} label="Pending review" value={pendingCount} />
            </motion.div>
          </motion.div>

          {/* Filter tabs */}
          <div className="mb-6 inline-flex gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              const count = subscriptions.filter((s: any) => matchesFilter(s, tab.key)).length;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#718096] hover:bg-[#F7F9F7] hover:text-[#2D3748]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="filter-tab-bg"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#4ADE80] to-[#22c55e] shadow-sm shadow-[#4ADE80]/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                  <span
                    className={`relative rounded-full px-1.5 text-[10px] font-semibold tabular-nums ${
                      active ? 'bg-white/25 text-white' : 'bg-[#F1F5F4] text-[#718096]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Content */}
          {loading && subscriptions.length === 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-12 w-12 rounded-2xl" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                    <Skeleton className="h-5 w-16" />
                  </div>
                  <Skeleton className="mt-5 h-6 w-36 rounded-full" />
                </div>
              ))}
            </div>
          ) : filteredSubscriptions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center rounded-2xl border border-dashed border-[#CBD5E0] bg-white/70 px-6 py-16 text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
                <CreditCard className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-[#2D3748]">{EMPTY_MESSAGES[activeFilter].title}</h3>
              <p className="mb-6 mt-1 max-w-sm text-sm text-[#718096]">{EMPTY_MESSAGES[activeFilter].description}</p>
              {activeFilter === 'all' && (
                <PrimaryButton label="Add subscription" icon={<Plus className="h-4 w-4" />} onClick={() => setShowAddForm(true)} />
              )}
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter}
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredSubscriptions.map((sub: any) => (
                <motion.div
                  key={sub.id}
                  variants={staggerItem}
                  onClick={() => setSelectedSubscription(sub)}
                  className="cursor-pointer"
                >
                  <SubscriptionCard subscription={sub} mode={sub.status === 'pending' ? 'pending' : 'active'} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </main>

        {/* Detail slide-over */}
        <AnimatePresence>
          {selectedSubscription && (
            <SubscriptionDetail
              subscription={{
                ...selectedSubscription,
                group_id: selectedSubscription.group_id ?? null,
                billing_day: selectedSubscription.billing_day ?? null,
              }}
              onClose={() => setSelectedSubscription(null)}
              onRefresh={() => {
                fetchSubscriptions();
                setSelectedSubscription(null);
              }}
            />
          )}
        </AnimatePresence>

        {/* Add form modal */}
        <AnimatePresence>
          {showAddForm && (
            <AddSubscriptionForm
              onClose={() => setShowAddForm(false)}
              onSuccess={() => {
                setShowAddForm(false);
                fetchSubscriptions();
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </PageWrapper>
  );
}
