import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, ChevronRight, Calendar } from 'lucide-react';
import { useSubscriptions } from '../../hooks/useSubscriptions';
import { getServiceLogo } from '../subscriptions/SubscriptionCard';
import { Panel } from '../ui/Panel';
import { Skeleton } from '../ui/Skeleton';
import { formatMoney, toMonthly } from '../../lib/currency';

const MAX_ROWS = 6;

function formatFrequency(frequency: string): string {
  const map: Record<string, string> = {
    monthly: 'Monthly',
    quarterly: 'Quarterly',
    semi_annual: 'Every 6 months',
    annual: 'Yearly',
    yearly: 'Yearly',
    weekly: 'Weekly',
  };
  return map[frequency?.toLowerCase()] || frequency;
}

function formatShortDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function ActiveSubscriptions() {
  const navigate = useNavigate();
  const { subscriptions, isLoading, fetchSubscriptions } = useSubscriptions();

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const active = subscriptions.filter((s) => s.status === 'active');
  const monthlyTotal = active.reduce((sum, s) => sum + toMonthly(Number(s.amount), s.frequency), 0);
  const primaryCurrency = active[0]?.currency ?? 'INR';

  return (
    <Panel
      title="Active Subscriptions"
      icon={<CreditCard className="h-4 w-4" />}
      count={active.length}
      action={active.length > 0 ? { label: 'View all', onClick: () => navigate('/subscriptions') } : undefined}
      footer={
        !isLoading && active.length > 0 ? (
          <div className="flex items-center justify-between border-t border-[#EEF2F0] bg-gradient-to-r from-[#F0FDF4] to-white px-5 py-4">
            <span className="text-sm font-medium text-[#718096]">Est. monthly total</span>
            <span className="text-lg font-bold tracking-tight text-[#16a34a] tabular-nums">
              {formatMoney(monthlyTotal, primaryCurrency, 2)}
              <span className="ml-1 text-xs font-normal text-[#718096]">/mo</span>
            </span>
          </div>
        ) : undefined
      }
    >
      {isLoading && active.length === 0 ? (
        <div className="divide-y divide-[#EEF2F0]">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-4">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      ) : active.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-12 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
            <CreditCard className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-[#2D3748]">No active subscriptions yet</p>
          <p className="mt-1 max-w-xs text-xs text-[#718096]">
            Scan Gmail or add one manually to start tracking your spending.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[#EEF2F0]">
          {active.slice(0, MAX_ROWS).map((sub, i) => {
            const logo = getServiceLogo(sub.service_name);
            const last = formatShortDate(sub.last_charged_at);
            return (
              <motion.li
                key={sub.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                onClick={() => navigate('/subscriptions')}
                className="group relative flex cursor-pointer items-center gap-4 px-5 py-3.5 transition-colors duration-200 hover:bg-[#F7FBF8]"
              >
                <span className="absolute inset-y-2 left-0 w-[3px] origin-center scale-y-0 rounded-r-full bg-[#4ADE80] transition-transform duration-200 group-hover:scale-y-100" />
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-105"
                  style={{ background: logo.bg }}
                >
                  {logo.svg ? (
                    <div className="h-5 w-5" dangerouslySetInnerHTML={{ __html: logo.svg }} />
                  ) : (
                    <span className="text-sm font-bold text-white">{sub.service_name.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#2D3748]">{sub.service_name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#718096]">
                    <span>{formatFrequency(sub.frequency)}</span>
                    {last && (
                      <>
                        <span className="text-[#CBD5E0]">•</span>
                        <Calendar className="h-3 w-3" />
                        <span>Last charged {last}</span>
                      </>
                    )}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#2D3748] tabular-nums">
                  {formatMoney(Number(sub.amount), sub.currency, 2)}
                </span>
                <ChevronRight className="h-4 w-4 -translate-x-1 text-[#CBD5E0] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-[#16a34a] group-hover:opacity-100" />
              </motion.li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
