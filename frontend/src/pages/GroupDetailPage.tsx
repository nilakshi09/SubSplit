import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  UserPlus,
  Trash2,
  LogOut,
  CreditCard,
  Loader2,
  AlertTriangle,
  Users,
  Hash,
} from 'lucide-react';
import { useGroups } from '../hooks/useGroups';
import { useAuth } from '../hooks/useAuth';
import { useBalances } from '../hooks/useBalances';
import { MemberList } from '../components/groups/MemberList';
import { InviteModal } from '../components/groups/InviteModal';
import { GroupBalanceSection } from '../components/groups/GroupBalanceSection';
import { SettlementHistory } from '../components/settlements/SettlementHistory';
import { SimulateChargeButton } from '../components/subscriptions/SimulateChargeButton';
import { Skeleton } from '../components/ui/Skeleton';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Panel } from '../components/ui/Panel';
import { PrimaryButton } from '../components/ui/PageHeader';
import { getServiceLogo } from '../components/subscriptions/SubscriptionCard';
import { formatMoney, toMonthly } from '../lib/currency';
import toast from 'react-hot-toast';

type TabKey = 'overview' | 'subscriptions' | 'balances' | 'history';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'subscriptions', label: 'Subscriptions' },
  { key: 'balances', label: 'Balances' },
  { key: 'history', label: 'History' },
];

export function GroupDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentGroup, isLoading, fetchGroup, deleteGroup, leaveGroup, removeMember } = useGroups();
  const { fetchGroupBalances, fetchNetSettlement } = useBalances();
  const { user } = useAuth();

  const [showInvite, setShowInvite] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');

  useEffect(() => {
    if (id) {
      fetchGroup(id);
      fetchGroupBalances(id);
      fetchNetSettlement(id);
    }
  }, [id]);

  const isAdmin = currentGroup?.members?.some(
    (m) => m.userId === user?.id && m.role === 'admin'
  ) ?? false;

  const handleDelete = async () => {
    if (!id) return;
    setIsDeleting(true);
    try {
      await deleteGroup(id);
      toast.success('Group deleted');
      navigate('/groups');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to delete group');
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleLeave = async () => {
    if (!id) return;
    setIsLeaving(true);
    try {
      await leaveGroup(id);
      toast.success('Left the group');
      navigate('/groups');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to leave group');
    } finally {
      setIsLeaving(false);
    }
  };

  const handleRemoveMember = async (userId: string) => {
    if (!id) return;
    try {
      await removeMember(id, userId);
      toast.success('Member removed');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to remove member');
    }
  };

  // Loading skeleton
  if (isLoading && !currentGroup) {
    return (
      <PageWrapper>
        <div className="min-h-screen app-bg">
          <AppHeader />
          <main className="max-w-6xl mx-auto px-6 py-8 pb-20 md:pb-8">
          <div className="flex items-center gap-4 mb-8">
            <Skeleton className="w-16 h-16 rounded-xl" />
            <div>
              <Skeleton className="h-7 w-48 mb-2" />
              <Skeleton className="h-4 w-64" />
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Skeleton className="h-64 w-full rounded-xl" />
            </div>
            <div>
              <Skeleton className="h-80 w-full rounded-xl" />
            </div>
          </div>
        </main>
        </div>
      </PageWrapper>
    );
  }

  if (!currentGroup) {
    return (
      <PageWrapper>
        <div className="min-h-screen app-bg">
          <AppHeader />
          <div className="flex items-center justify-center pb-20 md:pb-8" style={{ minHeight: 'calc(100vh - 73px)' }}>
          <div className="text-center">
            <p className="text-[#718096] text-lg mb-4">Group not found</p>
            <button
              onClick={() => navigate('/groups')}
              className="text-[#16a34a] hover:text-[#16a34a] text-sm font-medium transition-colors cursor-pointer"
            >
              ← Back to Groups
            </button>
          </div>
        </div>
        </div>
      </PageWrapper>
    );
  }

  // Calculate group stats
  const totalMonthly = (currentGroup.subscriptions || [])
    .filter((s: any) => s.status === 'active' || !s.status)
    .reduce((sum: number, s: any) => sum + toMonthly(Number(s.amount || 0), s.frequency), 0);
  const memberCount = currentGroup.members?.length ?? 0;
  const subscriptionCount = currentGroup.subscriptions?.length ?? 0;

  // Subscription list renderer (used in overview and subscriptions tabs)
  const renderSubscriptionList = () => (
    <>
      {currentGroup.subscriptions?.length > 0 ? (
        <div className="divide-y divide-[#EEF2F0]">
          {currentGroup.subscriptions.map((sub: any) => {
            const name = sub.service_name || sub.name || 'Subscription';
            const logo = getServiceLogo(name);
            return (
            <div key={sub.id} className="group relative transition-colors duration-200 hover:bg-[#F7FBF8]">
              <span className="absolute inset-y-2 left-0 w-[3px] scale-y-0 rounded-r-full bg-[#4ADE80] transition-transform duration-200 group-hover:scale-y-100" />
              <div className="px-5 pt-3.5 pb-2 flex items-center gap-3.5">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
                  style={{ background: logo.bg }}
                >
                  {logo.svg ? (
                    <div className="h-5 w-5" dangerouslySetInnerHTML={{ __html: logo.svg }} />
                  ) : (
                    <span className="text-sm font-bold text-white">{name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#2D3748] text-sm font-semibold truncate">{name}</p>
                  <p className="text-[#718096] text-xs">
                    {sub.split_type ? `Split: ${sub.split_type === 'equal' ? 'Equal' : 'Custom'}` : 'Shared subscription'}
                  </p>
                </div>
                <span className="text-[#2D3748] font-bold text-sm flex-shrink-0 tabular-nums">
                  {sub.amount != null ? formatMoney(Number(sub.amount), sub.currency || 'INR', 2) : '—'}
                </span>
              </div>
              <div className="px-5 pb-3 pl-[74px]">
                <SimulateChargeButton
                  subscriptionId={sub.id}
                  groupId={sub.group_id || id || null}
                  onCharged={() => {
                    if (id) {
                      fetchGroupBalances(id);
                      fetchNetSettlement(id);
                    }
                  }}
                />
              </div>
            </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center px-4">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
            <CreditCard className="h-5 w-5" />
          </div>
          <p className="text-[#2D3748] text-sm font-semibold mb-1">No subscriptions assigned yet</p>
          <p className="text-[#718096] text-xs">
            Assign subscriptions to this group to start splitting costs
          </p>
        </div>
      )}
    </>
  );

  // Admin settings panel
  const renderAdminSettings = () => {
    if (!isAdmin) return null;
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
      >
        <h3 className="text-[#2D3748] font-semibold text-sm mb-4">Group Settings</h3>

        {showDeleteConfirm ? (
          <div className="bg-red-500/5 border border-red-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 text-red-400 text-sm font-medium mb-2">
              <AlertTriangle className="w-4 h-4" />
              Delete this group?
            </div>
            <p className="text-[#718096] text-xs mb-3">
              This action cannot be undone. All members will be removed.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex items-center gap-1.5 bg-red-500 hover:bg-red-400 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                {isDeleting ? 'Deleting…' : 'Yes, Delete'}
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="text-[#718096] hover:text-[#718096] text-xs font-medium px-3 py-1.5 rounded-lg bg-[#F7F7F5] hover:bg-[#F1F5F4] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium text-red-500 border border-red-100 bg-red-50 hover:bg-red-100 hover:border-red-200 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Delete Group
          </button>
        )}
      </motion.div>
    );
  };

  const stats = [
    { icon: CreditCard, label: 'Monthly spend', value: formatMoney(totalMonthly, 'INR') },
    { icon: Users, label: 'Members', value: memberCount },
    { icon: Hash, label: 'Subscriptions', value: subscriptionCount },
  ];

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />

        <main className="mx-auto max-w-6xl px-6 pb-24 pt-6 md:pb-12">
          {/* Back link */}
          <button
            onClick={() => navigate('/groups')}
            className="group mb-5 inline-flex items-center gap-1.5 rounded-lg px-2 py-1 -ml-2 text-sm font-medium text-[#718096] transition-colors hover:bg-white hover:text-[#2D3748]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            All groups
          </button>

          {/* Group hero */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-[#DCFCE7] via-[#F0FDF4] to-white" />
            <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-md ring-1 ring-[#E2E8F0] transition-transform duration-300 hover:-rotate-6 hover:scale-105">
                  {currentGroup.emoji}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="truncate text-2xl font-bold tracking-tight text-[#2D3748]">{currentGroup.name}</h1>
                    {isAdmin && (
                      <span className="rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-semibold text-[#16a34a] ring-1 ring-[#BBF7D0]">
                        Admin
                      </span>
                    )}
                  </div>
                  {currentGroup.description && (
                    <p className="mt-0.5 line-clamp-1 text-sm text-[#718096]">{currentGroup.description}</p>
                  )}
                </div>
              </div>
              <div className="flex flex-shrink-0 items-center gap-2">
                <PrimaryButton label="Invite" icon={<UserPlus className="h-4 w-4" />} onClick={() => setShowInvite(true)} />
                {!isAdmin && (
                  <button
                    onClick={handleLeave}
                    disabled={isLeaving}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#718096] transition-all hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                  >
                    {isLeaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
                    Leave
                  </button>
                )}
              </div>
            </div>

            {/* Stats strip */}
            <div className="relative grid grid-cols-3 divide-x divide-[#EEF2F0] border-t border-[#EEF2F0]">
              {stats.map((s) => (
                <div key={s.label} className="group flex items-center gap-3 px-6 py-4 transition-colors hover:bg-[#F7FBF8]">
                  <span className="hidden h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0] transition-transform duration-300 group-hover:scale-110 sm:flex">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-[#718096]">{s.label}</p>
                    <p className="text-lg font-bold tracking-tight text-[#2D3748] tabular-nums">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="mb-6 inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                    active ? 'text-white' : 'text-[#718096] hover:bg-[#F7F9F7] hover:text-[#2D3748]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="group-tab-bg"
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#4ADE80] to-[#22c55e] shadow-sm shadow-[#4ADE80]/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-2"
              >
                <Panel title="Subscriptions" icon={<CreditCard className="h-4 w-4" />} count={subscriptionCount}>
                  {renderSubscriptionList()}
                </Panel>
              </motion.div>

              <div className="space-y-6">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <MemberList
                    members={currentGroup.members || []}
                    currentUserId={user?.id || ''}
                    isAdmin={isAdmin}
                    groupId={currentGroup.id}
                    groupName={currentGroup.name}
                    inviteCode={currentGroup.inviteCode}
                    onRemove={handleRemoveMember}
                  />
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <GroupBalanceSection groupId={currentGroup.id} currentUserId={user?.id || ''} />
                </motion.div>

                {renderAdminSettings()}
              </div>
            </div>
          )}

          {activeTab === 'subscriptions' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Panel title="All Subscriptions" icon={<CreditCard className="h-4 w-4" />} count={subscriptionCount}>
                {renderSubscriptionList()}
              </Panel>
            </motion.div>
          )}

          {activeTab === 'balances' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <GroupBalanceSection groupId={currentGroup.id} currentUserId={user?.id || ''} />
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <SettlementHistory groupId={currentGroup.id} currentUserId={user?.id || ''} />
            </motion.div>
          )}
        </main>

        {/* Invite Modal */}
        {showInvite && (
          <InviteModal
            groupId={currentGroup.id}
            groupName={currentGroup.name}
            inviteCode={currentGroup.inviteCode}
            onClose={() => setShowInvite(false)}
          />
        )}
      </div>
    </PageWrapper>
  );
}
