import { useEffect, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../lib/api';
import {
  CreditCard,
  TrendingUp,
  Clock,
  ScanLine,
  Loader2,
  Users,
  PlusCircle,
  ArrowUpRight,
  CalendarDays,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { scanResultMessage } from '../stores/subscriptionStore';
import { useBalances } from '../hooks/useBalances';
import { useNotifications } from '../hooks/useNotifications';
import { useGroups } from '../hooks/useGroups';
import { PendingReview } from '../components/dashboard/PendingReview';
import { ActiveSubscriptions } from '../components/dashboard/ActiveSubscriptions';
import { BalanceOverview } from '../components/dashboard/BalanceOverview';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { GroupsOverview } from '../components/dashboard/GroupsOverview';
import { StatCard } from '../components/ui/StatCard';
import { AddSubscriptionForm } from '../components/subscriptions/AddSubscriptionForm';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';
import { formatMoney, toMonthly } from '../lib/currency';
import toast from 'react-hot-toast';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

interface QuickActionProps {
  icon: ReactNode;
  iconClass: string;
  title: string;
  description: string;
  onClick: () => void;
  disabled?: boolean;
}

function QuickAction({ icon, iconClass, title, description, onClick, disabled }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 text-left shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#4ADE80]/50 hover:shadow-[0_14px_32px_-16px_rgba(34,197,94,0.35)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F0FDF4] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span
        className={`relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${iconClass}`}
      >
        {icon}
      </span>
      <span className="relative min-w-0 flex-1">
        <span className="block text-sm font-semibold text-[#2D3748]">{title}</span>
        <span className="block truncate text-xs text-[#718096]">{description}</span>
      </span>
      <ArrowUpRight className="relative h-4 w-4 flex-shrink-0 text-[#CBD5E0] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#16a34a]" />
    </button>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const greeting = getGreeting();
  const { subscriptions, pending, isLoading, isScanning, scanInbox, fetchSubscriptions, fetchPending } =
    useSubscriptions();
  const { fetchGlobalBalance } = useBalances();
  const { fetchNotifications } = useNotifications();
  const { fetchGroups } = useGroups();
  const [showAddSub, setShowAddSub] = useState(false);

  useEffect(() => {
    const seedAndFetch = async () => {
      try {
        const subData = await api.get<{ subscriptions: { service_name: string; amount: number; [key: string]: unknown }[] }>('/api/subscriptions');
        if (subData.subscriptions.length === 0) {
          const demoSubscriptions = [
            { service_name: 'Netflix', amount: 649, currency: 'INR', frequency: 'monthly', status: 'active' },
            { service_name: 'Spotify', amount: 119, currency: 'INR', frequency: 'monthly', status: 'active' },
            { service_name: 'ChatGPT Plus', amount: 1699, currency: 'INR', frequency: 'monthly', status: 'active' },
            { service_name: 'YouTube Premium', amount: 189, currency: 'INR', frequency: 'monthly', status: 'active' },
            { service_name: 'Amazon Prime', amount: 299, currency: 'INR', frequency: 'monthly', status: 'active' },
          ];

          for (const sub of demoSubscriptions) {
            await api.post('/api/subscriptions', sub);
          }
        }
      } catch (error) {
        console.error('Failed to seed demo data', error);
      } finally {
        fetchSubscriptions();
        fetchPending();
        fetchGlobalBalance();
        fetchNotifications();
        fetchGroups();
      }
    };

    seedAndFetch();
  }, []);

  const handleScan = async () => {
    try {
      const result = await scanInbox();
      toast.success(scanResultMessage(result));
    } catch {
      toast.error('Failed to scan Gmail.');
    }
  };

  const active = subscriptions.filter((s) => s.status === 'active');
  const monthlySpend = active.reduce((sum, s) => sum + toMonthly(Number(s.amount), s.frequency), 0);

  const currencyCounts = active.reduce<Record<string, number>>((acc, s) => {
    acc[s.currency] = (acc[s.currency] || 0) + 1;
    return acc;
  }, {});
  const primaryCurrency =
    Object.entries(currencyCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'INR';

  const statsLoading = isLoading && subscriptions.length === 0;
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <PageWrapper>
      <div className="relative min-h-screen app-bg">
        {/* Subtle static background accents */}
        <div className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden">
          <div
            className="absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.10) 0%, transparent 70%)', filter: 'blur(40px)' }}
          />
          <div
            className="absolute -bottom-48 -right-40 h-[600px] w-[600px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(148,163,184,0.12) 0%, transparent 70%)', filter: 'blur(50px)' }}
          />
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: 'linear-gradient(#2D3748 1px, transparent 1px), linear-gradient(90deg, #2D3748 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />
        </div>

        <AppHeader />

        <motion.main
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-6xl px-6 pb-24 pt-8 md:pb-12"
        >
          {/* ── Greeting ─────────────────────────────────────────── */}
          <motion.div variants={fadeUp} className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/80 px-3 py-1 text-xs font-medium text-[#718096] shadow-sm backdrop-blur">
                <CalendarDays className="h-3.5 w-3.5 text-[#16a34a]" />
                {today}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-[#2D3748] sm:text-[34px]">
                Good {greeting}, <span className="gradient-text">{user?.name?.split(' ')[0]}</span>
              </h1>
              <p className="mt-1.5 text-sm text-[#718096]">Here's what's happening with your shared subscriptions.</p>
            </div>
          </motion.div>

          {/* ── Stats ────────────────────────────────────────────── */}
          <motion.div variants={stagger} className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <motion.div variants={fadeUp}>
              <BalanceOverview />
            </motion.div>
            <motion.div variants={fadeUp}>
              <StatCard
                title="Active Subscriptions"
                value={active.length}
                isLoading={statsLoading}
                icon={<CreditCard className="h-5 w-5" />}
                color="teal"
                subtitle={active.length > 0 ? 'Tracked & being split' : 'Nothing tracked yet'}
                onClick={() => navigate('/subscriptions')}
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <StatCard
                title="Monthly Spend"
                value={formatMoney(monthlySpend, primaryCurrency)}
                isLoading={statsLoading}
                icon={<TrendingUp className="h-5 w-5" />}
                color="teal"
                subtitle={
                  active.length > 0
                    ? `≈ ${formatMoney(monthlySpend * 12, primaryCurrency)} per year`
                    : 'Add subscriptions to see spend'
                }
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <StatCard
                title="Pending Review"
                value={pending.length}
                icon={<Clock className="h-5 w-5" />}
                color={pending.length > 0 ? 'orange' : 'default'}
                subtitle={pending.length > 0 ? 'Found in Gmail — needs your review' : "You're all caught up"}
              />
            </motion.div>
          </motion.div>

          {/* ── Quick actions ────────────────────────────────────── */}
          <motion.div variants={fadeUp} className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <QuickAction
              onClick={handleScan}
              disabled={isScanning}
              iconClass="bg-blue-50 text-blue-500 ring-blue-100"
              icon={isScanning ? <Loader2 className="h-5 w-5 animate-spin" /> : <ScanLine className="h-5 w-5" />}
              title={isScanning ? 'Scanning Gmail…' : 'Scan Gmail'}
              description="Auto-detect subscriptions & charges"
            />
            <QuickAction
              onClick={() => navigate('/groups')}
              iconClass="bg-violet-50 text-violet-500 ring-violet-100"
              icon={<Users className="h-5 w-5" />}
              title="Create Group"
              description="Split costs with friends"
            />
            <QuickAction
              onClick={() => setShowAddSub(true)}
              iconClass="bg-[#F0FDF4] text-[#16a34a] ring-[#BBF7D0]"
              icon={<PlusCircle className="h-5 w-5" />}
              title="Add Subscription"
              description="Track one manually"
            />
          </motion.div>

          {/* ── Main content ─────────────────────────────────────── */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <motion.div variants={fadeUp} className="space-y-6 lg:col-span-2">
              <PendingReview />
              <ActiveSubscriptions />
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-6">
              <RecentActivity />
              <GroupsOverview />
            </motion.div>
          </div>
        </motion.main>

        {/* Add Subscription Modal */}
        {showAddSub && (
          <AddSubscriptionForm
            onClose={() => setShowAddSub(false)}
            onSuccess={() => {
              setShowAddSub(false);
              fetchSubscriptions();
            }}
          />
        )}
      </div>
    </PageWrapper>
  );
}
