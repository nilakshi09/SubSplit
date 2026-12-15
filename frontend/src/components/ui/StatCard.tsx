import { ReactNode } from 'react';
import { Skeleton } from './Skeleton';

interface StatCardProps {
  title: string;
  value: ReactNode;
  icon: ReactNode;
  subtitle?: ReactNode;
  trend?: { value: number; label: string };
  color?: 'default' | 'teal' | 'green' | 'orange';
  isLoading?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}

const colorStyles: Record<string, { chip: string; text: string }> = {
  default: { chip: 'bg-[#F1F5F4] ring-[#E2E8F0]', text: 'text-[#718096]' },
  teal: { chip: 'bg-[#F0FDF4] ring-[#BBF7D0]', text: 'text-[#16a34a]' },
  green: { chip: 'bg-[#F0FDF4] ring-[#BBF7D0]', text: 'text-[#16a34a]' },
  orange: { chip: 'bg-orange-50 ring-orange-100', text: 'text-orange-500' },
};

export function StatCard({
  title,
  value,
  icon,
  subtitle,
  trend,
  color = 'default',
  isLoading = false,
  onClick,
  children,
}: StatCardProps) {
  const colors = colorStyles[color];

  return (
    <div
      onClick={onClick}
      className={`group relative h-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:shadow-[0_16px_40px_-16px_rgba(34,197,94,0.30)] ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Accent line on hover */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* Soft glow */}
      <span className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#4ADE80]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <span className="text-[13px] font-medium text-[#718096]">{title}</span>
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${colors.chip} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
        >
          <span className={colors.text}>{icon}</span>
        </div>
      </div>

      <div className="relative mt-3">
        {isLoading ? (
          <Skeleton className="h-8 w-24 rounded-lg" />
        ) : (
          <div className="text-[28px] font-bold leading-tight tracking-tight text-[#2D3748] tabular-nums">
            {value}
          </div>
        )}

        {subtitle && !isLoading && <div className="mt-1.5 text-xs text-[#718096]">{subtitle}</div>}

        {trend && !isLoading && (
          <div className="mt-2 flex items-center gap-1">
            <span className={trend.value >= 0 ? 'text-xs text-[#16a34a]' : 'text-xs text-red-500'}>
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
            <span className="text-xs text-[#718096]">{trend.label}</span>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
