import { useNavigate } from 'react-router-dom';
import { Activity, Zap, Clock, CheckCircle2, UserPlus, Bell, HandCoins, BarChart3 } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { Panel } from '../ui/Panel';
import { timeAgo } from '../../lib/currency';

const TYPE_STYLE: Record<string, { icon: typeof Bell; className: string }> = {
  charge_detected: { icon: Zap, className: 'bg-amber-50 text-amber-500 ring-amber-100' },
  payment_reminder: { icon: Clock, className: 'bg-orange-50 text-orange-500 ring-orange-100' },
  reminder_nudge: { icon: Clock, className: 'bg-orange-50 text-orange-500 ring-orange-100' },
  reminder_final: { icon: Clock, className: 'bg-red-50 text-red-500 ring-red-100' },
  settlement_received: { icon: HandCoins, className: 'bg-blue-50 text-blue-500 ring-blue-100' },
  settlement_confirmed: { icon: CheckCircle2, className: 'bg-[#F0FDF4] text-[#16a34a] ring-[#BBF7D0]' },
  member_joined: { icon: UserPlus, className: 'bg-violet-50 text-violet-500 ring-violet-100' },
  monthly_summary: { icon: BarChart3, className: 'bg-sky-50 text-sky-500 ring-sky-100' },
};
const DEFAULT_STYLE = { icon: Bell, className: 'bg-gray-50 text-gray-500 ring-gray-100' };

export function RecentActivity() {
  const navigate = useNavigate();
  const { notifications, markAsRead } = useNotifications();
  const recent = notifications.slice(0, 5);

  return (
    <Panel
      title="Recent Activity"
      icon={<Activity className="h-4 w-4" />}
      action={{ label: 'View all', onClick: () => navigate('/notifications') }}
    >
      {recent.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-10 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7F7F5] text-[#A0AEC0] ring-1 ring-[#E2E8F0]">
            <Bell className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-[#2D3748]">No recent activity</p>
          <p className="mt-1 text-xs text-[#718096]">Charges, payments and group updates show up here.</p>
        </div>
      ) : (
        <ul className="divide-y divide-[#EEF2F0]">
          {recent.map((n) => {
            const style = TYPE_STYLE[n.type] ?? DEFAULT_STYLE;
            const Icon = style.icon;
            return (
              <li
                key={n.id}
                onClick={async () => {
                  if (!n.read_at) await markAsRead(n.id);
                  if (n.action_url) navigate(n.action_url);
                }}
                className="group flex cursor-pointer items-start gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-[#F7FBF8]"
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ring-1 transition-transform duration-200 group-hover:scale-110 ${style.className}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-[#2D3748]">{n.title}</p>
                    {!n.read_at && <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#4ADE80]" />}
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#718096]">{n.body}</p>
                </div>
                <span className="flex-shrink-0 pt-0.5 text-[11px] text-[#A0AEC0]">{timeAgo(n.created_at)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
