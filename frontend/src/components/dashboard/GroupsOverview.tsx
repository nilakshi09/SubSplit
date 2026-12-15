import { useNavigate } from 'react-router-dom';
import { Users, ChevronRight, Plus } from 'lucide-react';
import { useGroups } from '../../hooks/useGroups';
import { Panel } from '../ui/Panel';
import { Skeleton } from '../ui/Skeleton';

export function GroupsOverview() {
  const navigate = useNavigate();
  const { groups, isLoading } = useGroups();

  return (
    <Panel
      title="Your Groups"
      icon={<Users className="h-4 w-4" />}
      count={groups.length}
      action={groups.length > 0 ? { label: 'View all', onClick: () => navigate('/groups') } : undefined}
    >
      {isLoading && groups.length === 0 ? (
        <div className="space-y-3 p-5">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      ) : groups.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-10 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
            <Users className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-[#2D3748]">No groups yet</p>
          <p className="mt-1 text-xs text-[#718096]">Create a group to start splitting with friends.</p>
          <button
            onClick={() => navigate('/groups')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#4ADE80] px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-[#4ADE80]/30 transition-all hover:bg-[#22c55e] hover:shadow-md"
          >
            <Plus className="h-3.5 w-3.5" />
            Create group
          </button>
        </div>
      ) : (
        <ul className="divide-y divide-[#EEF2F0]">
          {groups.slice(0, 5).map((group) => {
            const members = group.memberCount ?? 0;
            const subs = group.subscriptionCount ?? 0;
            return (
              <li
                key={group.id}
                onClick={() => navigate(`/groups/${group.id}`)}
                className="group flex cursor-pointer items-center gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-[#F7FBF8]"
              >
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F0FDF4] to-white text-xl ring-1 ring-[#E2E8F0] transition-transform duration-200 group-hover:scale-105 group-hover:ring-[#BBF7D0]">
                  {group.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#2D3748]">{group.name}</p>
                  <p className="mt-0.5 text-xs text-[#718096]">
                    {members} member{members !== 1 ? 's' : ''} · {subs} subscription{subs !== 1 ? 's' : ''}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#CBD5E0] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#16a34a]" />
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
