import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Clock } from 'lucide-react';
import { useSubscriptions } from '../../hooks/useSubscriptions';
import { SubscriptionCard } from '../subscriptions/SubscriptionCard';
import { Panel } from '../ui/Panel';
import { Skeleton } from '../ui/Skeleton';
import toast from 'react-hot-toast';

export function PendingReview() {
  const { pending, isScanning, fetchPending, confirmSubscription, dismissSubscription } = useSubscriptions();

  useEffect(() => {
    fetchPending();
  }, []);

  const handleConfirm = async (id: string) => {
    const sub = pending.find((p) => p.id === id);
    try {
      await confirmSubscription(id);
      toast.success(`${sub?.service_name || 'Subscription'} added!`);
    } catch {
      toast.error('Failed to confirm subscription');
    }
  };

  const handleDismiss = async (id: string) => {
    try {
      await dismissSubscription(id);
      toast.success('Subscription dismissed');
    } catch {
      toast.error('Failed to dismiss subscription');
    }
  };

  // Only render the section when there's something to show
  if (pending.length === 0 && !isScanning) return null;

  return (
    <Panel
      title="Pending Review"
      icon={<Clock className="h-4 w-4" />}
      count={pending.length}
      headerRight={
        <span className="hidden text-xs text-[#718096] sm:inline">Found in your Gmail — confirm to start tracking</span>
      }
    >
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {isScanning && pending.length === 0 &&
          [1, 2].map((i) => (
            <div key={i} className="rounded-2xl border border-[#E2E8F0] p-4">
              <div className="mb-3 flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                  <Skeleton className="h-3.5 w-28" />
                  <Skeleton className="h-3 w-16" />
                </div>
              </div>
              <Skeleton className="h-1.5 w-full rounded-full" />
            </div>
          ))}

        <AnimatePresence mode="popLayout">
          {pending.map((sub) => (
            <SubscriptionCard
              key={sub.id}
              subscription={sub}
              mode="pending"
              onConfirm={handleConfirm}
              onDismiss={handleDismiss}
            />
          ))}
        </AnimatePresence>
      </div>
    </Panel>
  );
}
