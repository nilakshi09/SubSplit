import { ArrowUpRight, Users, CreditCard } from 'lucide-react';

interface GroupCardProps {
  group: {
    id: string;
    name: string;
    emoji: string;
    description: string | null;
    memberCount?: number;
    subscriptionCount?: number;
  };
  onClick: () => void;
}

export function GroupCard({ group, onClick }: GroupCardProps) {
  const members = group.memberCount ?? 0;
  const subs = group.subscriptionCount ?? 0;

  return (
    <div
      onClick={onClick}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:shadow-[0_18px_40px_-18px_rgba(34,197,94,0.35)]"
    >
      {/* Accent line + soft glow on hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#4ADE80]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-white text-2xl ring-1 ring-[#E2E8F0] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:ring-[#BBF7D0]">
            {group.emoji}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold tracking-tight text-[#2D3748]">{group.name}</h3>
            <p className="mt-0.5 line-clamp-1 text-[13px] text-[#718096]">
              {group.description || 'No description'}
            </p>
          </div>
        </div>
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#F7F9F7] text-[#A0AEC0] ring-1 ring-[#E2E8F0] transition-all duration-300 group-hover:bg-[#4ADE80] group-hover:text-white group-hover:ring-[#4ADE80]">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>

      <div className="relative mt-5 flex items-center gap-2 border-t border-[#EEF2F0] pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F7] px-2.5 py-1 text-xs font-medium text-[#4A5568] ring-1 ring-[#E2E8F0]">
          <Users className="h-3.5 w-3.5 text-[#16a34a]" />
          {members} member{members !== 1 ? 's' : ''}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F9F7] px-2.5 py-1 text-xs font-medium text-[#4A5568] ring-1 ring-[#E2E8F0]">
          <CreditCard className="h-3.5 w-3.5 text-[#16a34a]" />
          {subs} subscription{subs !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}
