import { useEffect, useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Users, CreditCard, Layers } from 'lucide-react';
import { useGroups } from '../hooks/useGroups';
import { GroupCard } from '../components/groups/GroupCard';
import { CreateGroupForm } from '../components/groups/CreateGroupForm';
import { Skeleton } from '../components/ui/Skeleton';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';
import { PageHeader, PrimaryButton } from '../components/ui/PageHeader';

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const } },
};

function SummaryChip({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white/80 px-3 py-1 text-xs font-medium text-[#4A5568] shadow-sm backdrop-blur">
      <span className="text-[#16a34a]">{icon}</span>
      {label}
    </span>
  );
}

export function GroupsPage() {
  const navigate = useNavigate();
  const { groups, isLoading, fetchGroups } = useGroups();
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    fetchGroups();
  }, []);

  const totalSubs = groups.reduce((sum, g) => sum + (g.subscriptionCount ?? 0), 0);

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />

        <main className="mx-auto max-w-6xl px-6 pb-24 pt-8 md:pb-12">
          <PageHeader
            title="My Groups"
            subtitle="Friend circles you split subscriptions with."
            eyebrow={
              groups.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  <SummaryChip icon={<Layers className="h-3.5 w-3.5" />} label={`${groups.length} group${groups.length !== 1 ? 's' : ''}`} />
                  <SummaryChip icon={<CreditCard className="h-3.5 w-3.5" />} label={`${totalSubs} shared subscription${totalSubs !== 1 ? 's' : ''}`} />
                </div>
              ) : undefined
            }
            action={{ label: 'New Group', icon: <Plus className="h-4 w-4" />, onClick: () => setShowCreate(true) }}
          />

          {/* Loading state */}
          {isLoading && groups.length === 0 && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                  <div className="mb-5 flex items-center gap-3">
                    <Skeleton className="h-12 w-12 rounded-2xl" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                  <div className="flex gap-2 border-t border-[#EEF2F0] pt-4">
                    <Skeleton className="h-6 w-24 rounded-full" />
                    <Skeleton className="h-6 w-28 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!isLoading && groups.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center rounded-2xl border border-dashed border-[#CBD5E0] bg-white/70 px-6 py-16 text-center"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-[#2D3748]">No groups yet</h3>
              <p className="mb-6 mt-1 max-w-sm text-sm text-[#718096]">
                Create a group and invite your friends to start splitting subscriptions.
              </p>
              <PrimaryButton label="Create your first group" icon={<Plus className="h-4 w-4" />} onClick={() => setShowCreate(true)} />
            </motion.div>
          )}

          {/* Groups grid */}
          {groups.length > 0 && (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {groups.map((group) => (
                <motion.div key={group.id} variants={staggerItem}>
                  <GroupCard group={group} onClick={() => navigate(`/groups/${group.id}`)} />
                </motion.div>
              ))}

              {/* Create new group tile */}
              <motion.button
                variants={staggerItem}
                onClick={() => setShowCreate(true)}
                className="group flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#CBD5E0] bg-white/50 p-5 text-[#718096] transition-all duration-300 hover:-translate-y-1 hover:border-[#4ADE80] hover:bg-[#F0FDF4]/60 hover:text-[#16a34a]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-[#E2E8F0] transition-all duration-300 group-hover:rotate-90 group-hover:bg-[#4ADE80] group-hover:text-white group-hover:ring-[#4ADE80]">
                  <Plus className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold">Create new group</span>
              </motion.button>
            </motion.div>
          )}
        </main>

        {/* Create Group Modal */}
        {showCreate && (
          <CreateGroupForm
            onClose={() => setShowCreate(false)}
            onSuccess={(group) => {
              setShowCreate(false);
              navigate(`/groups/${group.id}`);
            }}
          />
        )}
      </div>
    </PageWrapper>
  );
}
