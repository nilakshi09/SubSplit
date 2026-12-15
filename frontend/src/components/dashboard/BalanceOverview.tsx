import { useEffect } from 'react';
import { Scale, CheckCircle2 } from 'lucide-react';
import { useBalances } from '../../hooks/useBalances';
import { StatCard } from '../ui/StatCard';
import { formatMoney } from '../../lib/currency';

/** Single stat card summarising what the user owes / is owed across all groups. */
export function BalanceOverview() {
  const { globalBalance, fetchGlobalBalance } = useBalances();

  useEffect(() => {
    fetchGlobalBalance();
  }, []);

  const { totalOwed, totalOwedToMe, currency } = globalBalance;
  const allSettled = totalOwed === 0 && totalOwedToMe === 0;

  if (allSettled) {
    return (
      <StatCard
        title="Balance"
        color="teal"
        icon={<CheckCircle2 className="h-5 w-5" />}
        value={<span className="text-[#16a34a]">All settled</span>}
        subtitle="No outstanding balances across groups"
      />
    );
  }

  const net = totalOwedToMe - totalOwed;

  return (
    <StatCard
      title="Net Balance"
      color={net >= 0 ? 'teal' : 'orange'}
      icon={<Scale className="h-5 w-5" />}
      value={
        <span className={net >= 0 ? 'text-[#16a34a]' : 'text-orange-500'}>
          {net >= 0 ? '+' : '−'}
          {formatMoney(net, currency)}
        </span>
      }
    >
      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
        <span className="rounded-full bg-orange-50 px-2.5 py-1 text-orange-600 ring-1 ring-orange-100">
          You owe {formatMoney(totalOwed, currency)}
        </span>
        <span className="rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[#16a34a] ring-1 ring-[#BBF7D0]">
          Owed {formatMoney(totalOwedToMe, currency)}
        </span>
      </div>
    </StatCard>
  );
}
