import { motion } from 'framer-motion';
import { ArrowRight, Users, CreditCard } from 'lucide-react';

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0, 0, 0.2, 1] }}
      onClick={onClick}
      className="group-card p-6 cursor-pointer group relative"
    >
      {/* Top: icon + name */}
      <div className="flex items-center gap-3 mb-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4ADE80]/20 to-[#4ADE80]/5 flex items-center justify-center border border-[#4ADE80]/20 flex-shrink-0">
          <span className="text-2xl font-bold text-[#16a34a]">
            {group.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <h3 className="text-[#2D3748] font-bold text-xl truncate">{group.name}</h3>
      </div>

      {/* Description */}
      {group.description && (
        <p className="text-[#718096] text-sm mt-1 mb-4 line-clamp-2">{group.description}</p>
      )}

      {/* Bottom row: member count + subscription count */}
      <div className="flex items-center gap-4 text-[#718096] text-sm mt-auto pt-3 border-t border-[#E2E8F0]">
        <span className="flex items-center gap-1.5">
          <Users size={14} />
          {group.memberCount ?? 0} member{(group.memberCount ?? 0) !== 1 ? 's' : ''}
        </span>
        <span className="flex items-center gap-1.5">
          <CreditCard size={14} />
          {group.subscriptionCount ?? 0} subscription{(group.subscriptionCount ?? 0) !== 1 ? 's' : ''}
        </span>
      </div>
      <ArrowRight className="absolute bottom-5 right-5 w-4 h-4 text-[#718096] opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
}
