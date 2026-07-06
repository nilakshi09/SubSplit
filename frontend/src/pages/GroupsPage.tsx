import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Users } from 'lucide-react';
import { useGroups } from '../hooks/useGroups';
import { GroupCard } from '../components/groups/GroupCard';
import { CreateGroupForm } from '../components/groups/CreateGroupForm';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { AppHeader } from '../components/layout/AppHeader';
import { PageWrapper } from '../components/layout/PageWrapper';

// Stagger variants — EXACT same as subscription showcase grid
const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function GroupsPage() {
  const navigate = useNavigate();
  const { groups, isLoading, fetchGroups } = useGroups();
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    fetchGroups();
  }, []);

  return (
    <PageWrapper>
      <div className="min-h-screen app-bg">
        <AppHeader />

      {/* Page Title Row */}
      <div className="max-w-6xl mx-auto px-6 pt-8 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl font-bold text-[#2D3748]"
        >My Groups</motion.h1>
        {/* "New Group" button — EXACT same as landing "Sign Up Free" */}
        <motion.button
          onClick={() => setShowCreate(true)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] bg-[length:200%_auto] hover:bg-[position:100%_0] text-white font-semibold px-6 py-2.5 rounded-full shadow-lg shadow-[#4ADE80]/25 hover:shadow-[0_8px_30px_rgba(74,222,128,0.4)] transition-all duration-500 btn-shimmer"
        >
          <Plus className="w-4 h-4" />
          New Group
        </motion.button>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8 pb-20 md:pb-8">
        {/* Loading state */}
        {isLoading && groups.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <Skeleton className="w-10 h-10 rounded-lg" />
                  <Skeleton className="h-5 w-32" />
                </div>
                <Skeleton className="h-4 w-full mb-3" />
                <div className="flex gap-4">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && groups.length === 0 && (
          <EmptyState
            icon={<Users className="w-10 h-10" />}
            title="No groups yet"
            description="Create a group and invite your friends to start splitting subscriptions"
            action={{
              label: 'Create First Group',
              onClick: () => setShowCreate(true),
            }}
          />
        )}

        {/* Groups grid — stagger EXACT same as subscription showcase */}
        {groups.length > 0 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {groups.map((group) => (
              <motion.div
                key={group.id}
                variants={staggerItem}
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.08)', borderColor: 'rgba(74,222,128,0.3)' }}
                whileTap={{ scale: 0.98 }}
              >
                <GroupCard
                  group={group}
                  onClick={() => navigate(`/groups/${group.id}`)}
                />
              </motion.div>
            ))}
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
