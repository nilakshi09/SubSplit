import { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface PanelProps {
  title: string;
  icon?: ReactNode;
  count?: number;
  action?: { label: string; onClick: () => void };
  headerRight?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/** White card section with a consistent header — used across the dashboard. */
export function Panel({ title, icon, count, action, headerRight, children, footer, className = '' }: PanelProps) {
  return (
    <section
      className={`overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-shadow duration-300 hover:shadow-[0_12px_32px_-18px_rgba(16,24,40,0.18)] ${className}`}
    >
      <header className="flex items-center justify-between gap-3 border-b border-[#EEF2F0] px-5 py-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {icon && (
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
              {icon}
            </span>
          )}
          <h2 className="truncate text-[15px] font-semibold tracking-tight text-[#2D3748]">{title}</h2>
          {count !== undefined && count > 0 && (
            <span className="rounded-full bg-[#F0FDF4] px-2 py-0.5 text-[11px] font-semibold text-[#16a34a] ring-1 ring-[#BBF7D0]">
              {count}
            </span>
          )}
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          {headerRight}
          {action && (
            <button
              onClick={action.onClick}
              className="group/action inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[13px] font-medium text-[#16a34a] transition-colors hover:bg-[#F0FDF4]"
            >
              {action.label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/action:translate-x-0.5" />
            </button>
          )}
        </div>
      </header>
      {children}
      {footer}
    </section>
  );
}
