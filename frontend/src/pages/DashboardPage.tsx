import { useEffect, useState } from 'react';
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
  Bell,
  ArrowRight,
  Zap,
  CheckCircle,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { useBalances } from '../hooks/useBalances';
import { useNotifications } from '../hooks/useNotifications';
import { useGroups } from '../hooks/useGroups';
import { PendingReview } from '../components/dashboard/PendingReview';
import { ActiveSubscriptions } from '../components/dashboard/ActiveSubscriptions';
import { BalanceOverview } from '../components/dashboard/BalanceOverview';
import { StatCard } from '../components/ui/StatCard';
import { GroupCard } from '../components/groups/GroupCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { AddSubscriptionForm } from '../components/subscriptions/AddSubscriptionForm';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';
import toast from 'react-hot-toast';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  return 'evening';
}

function formatStatCurrency(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  const symbol = symbols[currency.toUpperCase()] || currency + ' ';
  return `${symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}


// Stagger variants — EXACT same as Hero.tsx member avatars
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const greeting = getGreeting();
  const { subscriptions, pending, isScanning, scanInbox, fetchSubscriptions, fetchPending } =
    useSubscriptions();
  const { fetchGlobalBalance } = useBalances();
  const { notifications, fetchNotifications } = useNotifications();
  const { groups, isLoading: groupsLoading, fetchGroups } = useGroups();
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

  const active = subscriptions.filter((s) => s.status === 'active');
  const hasNoData = active.length === 0 && pending.length === 0;
  

  // Monthly spend calculation
  const monthlySpend = active.reduce((sum, sub) => {
    const freq = sub.frequency.toLowerCase();
    if (freq === 'annual' || freq === 'yearly') return sum + sub.amount / 12;
    if (freq === 'quarterly') return sum + sub.amount / 3;
    if (freq === 'weekly') return sum + sub.amount * 4.33;
    return sum + sub.amount;
  }, 0);

  const primaryCurrency =
    active.length > 0
      ? active
          .map((s) => s.currency)
          .sort(
            (a, b) =>
              active.filter((s) => s.currency === b).length -
              active.filter((s) => s.currency === a).length
          )[0]
      : 'INR';

  const recentNotifications = notifications.slice(0, 5);

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg relative overflow-hidden">

        {/* Premium animated background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none select-none -z-10">

          {/* Large slow orbs — very subtle */}
          <motion.div
            animate={{ 
              x: [0, 40, 10, 0], 
              y: [0, -30, 15, 0],
              scale: [1, 1.08, 0.97, 1]
            }}
            transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut' }}
            className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full"
            style={{ 
              background: 'radial-gradient(circle, rgba(203,213,225,0.18) 0%, transparent 70%)',
              filter: 'blur(50px)'
            }}
          />
          <motion.div
            animate={{ 
              x: [0, -40, -10, 0], 
              y: [0, 25, -15, 0],
              scale: [1, 0.92, 1.06, 1]
            }}
            transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut', delay: 8 }}
            className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full"
            style={{ 
              background: 'radial-gradient(circle, rgba(148,163,184,0.15) 0%, transparent 70%)',
              filter: 'blur(60px)'
            }}
          />
          <motion.div
            animate={{ 
              x: [0, 20, -20, 0], 
              y: [0, -20, 20, 0]
            }}
            transition={{ repeat: Infinity, duration: 35, ease: 'easeInOut', delay: 12 }}
            className="absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full"
            style={{ 
              background: 'radial-gradient(circle, rgba(74,222,128,0.05) 0%, transparent 70%)',
              filter: 'blur(40px)'
            }}
          />

          {/* Rotating geometric shapes — very light */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
            className="absolute top-20 right-[10%] w-14 h-14 border border-[#E2E8F0] rounded-2xl opacity-40"
          />
          <motion.div
            animate={{ rotate: [0, -360] }}
            transition={{ repeat: Infinity, duration: 50, ease: 'linear' }}
            className="absolute bottom-40 left-[8%] w-10 h-10 border border-[#CBD5E0] rounded-xl opacity-30"
          />
          <motion.div
            animate={{ 
              rotate: [45, 405],
              y: [0, -15, 0]
            }}
            transition={{ 
              rotate: { repeat: Infinity, duration: 30, ease: 'linear' },
              y: { repeat: Infinity, duration: 8, ease: 'easeInOut' }
            }}
            className="absolute top-1/3 left-[5%] w-8 h-8 border border-[#E2E8F0] rounded-lg opacity-35"
          />
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
            className="absolute bottom-1/3 right-[6%] w-12 h-12 border border-[#E2E8F0] rounded-2xl opacity-30"
          />

          {/* Floating dots */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, i % 2 === 0 ? -12 : 12, 0],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 5 + i * 1.2, 
                ease: 'easeInOut',
                delay: i * 0.7
              }}
              className="absolute rounded-full"
              style={{
                width: i % 3 === 0 ? '5px' : i % 3 === 1 ? '3px' : '6px',
                height: i % 3 === 0 ? '5px' : i % 3 === 1 ? '3px' : '6px',
                backgroundColor: i % 3 === 0 ? '#CBD5E0' : i % 3 === 1 ? '#4ADE80' : '#94A3B8',
                left: `${8 + i * 11}%`,
                top: `${15 + (i % 4) * 20}%`,
                opacity: 0.35
              }}
            />
          ))}

          {/* Subtle grid pattern */}
          <div 
            className="absolute inset-0 opacity-[0.018]"
            style={{
              backgroundImage: `
                linear-gradient(#2D3748 1px, transparent 1px),
                linear-gradient(90deg, #2D3748 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}
          />

          {/* Large rotating dashed circle */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 80, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
            style={{ 
              border: '1px dashed rgba(45,55,72,0.05)',
            }}
          />
          <motion.div
            animate={{ rotate: [0, -360] }}
            transition={{ repeat: Infinity, duration: 100, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full"
            style={{ 
              border: '1px dashed rgba(45,55,72,0.03)',
            }}
          />

          {/* Corner glow accents */}
          <motion.div
            animate={{ opacity: [0.15, 0.3, 0.15] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute top-0 right-0 w-72 h-72"
            style={{
              background: 'radial-gradient(circle at top right, rgba(74,222,128,0.08) 0%, transparent 60%)'
            }}
          />
          <motion.div
            animate={{ opacity: [0.1, 0.25, 0.1] }}
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 3 }}
            className="absolute bottom-0 left-0 w-72 h-72"
            style={{
              background: 'radial-gradient(circle at bottom left, rgba(203,213,225,0.2) 0%, transparent 60%)'
            }}
          />

        </div>

        <AppHeader />

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 pb-20 md:pb-8">
        {/* Greeting */}
        <div className="flex items-center justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-3xl font-bold text-[#2D3748]">
              Good {greeting}, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-[#718096] text-sm mt-1">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>
          {hasNoData && (
            <button
              onClick={async () => {
                try {
                  const result = await scanInbox();
                  toast.success(`Found ${result.detected} subscription${result.detected !== 1 ? 's' : ''}!`);
                } catch {
                  toast.error('Failed to scan Gmail.');
                }
              }}
              disabled={isScanning}
              className="flex items-center gap-1.5 bg-[#4ADE80] hover:bg-[#22c55e] disabled:opacity-50 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              {isScanning ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <ScanLine className="w-3.5 h-3.5" />
              )}
              {isScanning ? 'Scanning…' : 'Scan Gmail'}
            </button>
          )}
        </div>

        {/* Stat Cards — stagger EXACT same as hero member avatars */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10"
        >
          {/* Balance Overview — You Owe + Owed to You */}
          <motion.div variants={staggerItem} whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }} transition={{ type: 'spring', damping: 20 }}>
            <BalanceOverview />
          </motion.div>

          <motion.div variants={staggerItem} whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }} transition={{ type: 'spring', damping: 20 }}>
            <StatCard
              title="Active Subscriptions"
              value={active.length > 0 ? active.length : '—'}
              icon={<CreditCard className="w-5 h-5" />}
              color="teal"
            />
          </motion.div>
          <motion.div variants={staggerItem} whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }} transition={{ type: 'spring', damping: 20 }}>
            <StatCard
              title="Monthly Spend"
              value={active.length > 0 ? formatStatCurrency(monthlySpend, primaryCurrency) : '—'}
              icon={<TrendingUp className="w-5 h-5" />}
              color="teal"
            />
          </motion.div>
          <motion.div variants={staggerItem} whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }} transition={{ type: 'spring', damping: 20 }}>
            <StatCard
              title="Pending Review"
              value={pending.length > 0 ? pending.length : '—'}
              icon={<Clock className="w-5 h-5" />}
              color={pending.length > 0 ? 'orange' : 'default'}
            />
          </motion.div>
        </motion.div>

        {/* Quick Actions — EXACT same hover as hero "Settle Up" button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          <motion.button
            onClick={async () => {
              try {
                const result = await scanInbox();
                toast.success(`Found ${result.detected} subscription${result.detected !== 1 ? 's' : ''}!`);
              } catch {
                toast.error('Failed to scan Gmail.');
              }
            }}
            disabled={isScanning}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(74,222,128,0.1)', borderColor: '#4ADE80' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', damping: 20 }}
            className="action-card p-5 flex items-center gap-3 text-left disabled:opacity-50"
          >
            <motion.div whileHover={{ scale: 1.2, rotate: 5 }} className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <ScanLine size={20} className="text-blue-500" />
            </motion.div>
            <div>
              <p className="text-sm font-medium text-[#2D3748]">Scan Gmail</p>
              <p className="text-xs text-[#718096]">Auto-detect subscriptions</p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => navigate('/groups')}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(74,222,128,0.1)', borderColor: '#4ADE80' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', damping: 20 }}
            className="action-card p-5 flex items-center gap-3 text-left"
          >
            <motion.div whileHover={{ scale: 1.2, rotate: 5 }} className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
              <Users size={20} className="text-purple-500" />
            </motion.div>
            <div>
              <p className="text-sm font-medium text-[#2D3748]">Create Group</p>
              <p className="text-xs text-[#718096]">Split with friends</p>
            </div>
          </motion.button>

          <motion.button
            onClick={() => setShowAddSub(true)}
            whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(74,222,128,0.1)', borderColor: '#4ADE80' }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', damping: 20 }}
            className="action-card p-5 flex items-center gap-3 text-left"
          >
            <motion.div whileHover={{ scale: 1.2, rotate: 5 }} className="w-10 h-10 rounded-xl bg-[#F0FDF4] flex items-center justify-center flex-shrink-0">
              <PlusCircle size={20} className="text-[#16a34a]" />
            </motion.div>
            <div>
              <p className="text-sm font-medium text-[#2D3748]">Add Subscription</p>
              <p className="text-xs text-[#718096]">Track manually</p>
            </div>
          </motion.button>
        </motion.div>

        {/* Pending Review */}
        <PendingReview />

        {/* Active Subscriptions */}
        <ActiveSubscriptions />

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 mb-10"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-heading">Recent Activity</h2>
            <button
              onClick={() => navigate('/notifications')}
              className="text-[#16a34a] hover:text-[#22c55e] text-sm font-medium transition-colors flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentNotifications.length === 0 ? (
            <p className="text-sm text-[#718096]">No recent activity</p>
          ) : (
            <div className="space-y-2">
              {recentNotifications.map((notif, index) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  whileHover={{ x: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', backgroundColor: 'rgba(74,222,128,0.03)', borderRadius: '12px' }}
                  className="activity-item flex items-center gap-3 p-3"
                >
                  <motion.div whileHover={{ rotate: 15, scale: 1.1 }} className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notif.type === 'charge_detected' ? 'bg-amber-50' :
                    notif.type === 'payment_reminder' ? 'bg-orange-50' :
                    notif.type === 'settlement_confirmed' ? 'bg-green-50' :
                    notif.type === 'member_joined' ? 'bg-blue-50' : 'bg-gray-50'
                  }`}>
                    {notif.type === 'charge_detected' ? <Zap size={14} className="text-amber-500" /> :
                     notif.type === 'payment_reminder' ? <Clock size={14} className="text-orange-500" /> :
                     notif.type === 'settlement_confirmed' ? <CheckCircle size={14} className="text-green-600" /> :
                     notif.type === 'member_joined' ? <UserPlus size={14} className="text-blue-500" /> :
                     <Bell size={14} className="text-gray-500" />}
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-[#2D3748] font-medium truncate">{notif.title}</p>
                  </div>
                  <span className="text-xs text-[#718096] flex-shrink-0">{timeAgo(notif.created_at)}</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Your Groups */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-heading">Your Groups</h2>
            <button
              onClick={() => navigate('/groups')}
              className="text-[#16a34a] hover:text-[#22c55e] text-sm font-medium transition-colors flex items-center gap-1"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {groupsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : groups.length === 0 ? (
            <EmptyState
              icon={<Users className="w-10 h-10" />}
              title="No groups yet"
              description="Create or join a group to start splitting subscriptions"
              action={{ label: 'Create Group', onClick: () => navigate('/groups') }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {groups.slice(0, 4).map((group) => (
                <motion.div
                  key={group.id}
                  whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(74,222,128,0.1)', borderColor: 'rgba(74,222,128,0.3)' }}
                  transition={{ type: 'spring', damping: 20 }}
                >
                  <GroupCard group={group} onClick={() => navigate(`/groups/${group.id}`)} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>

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
