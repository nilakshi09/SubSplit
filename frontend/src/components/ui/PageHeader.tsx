import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: React.ReactNode;
  action?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  };
}

/** Consistent page title row used across the app pages. */
export function PageHeader({ title, subtitle, eyebrow, action }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        {eyebrow && <div className="mb-3">{eyebrow}</div>}
        <h1 className="text-3xl font-bold tracking-tight text-[#2D3748]">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-[#718096]">{subtitle}</p>}
      </div>
      {action && <PrimaryButton onClick={action.onClick} icon={action.icon} label={action.label} />}
    </motion.div>
  );
}

export function PrimaryButton({
  label,
  icon,
  onClick,
  disabled,
  type = 'button',
  className = '',
}: {
  label: React.ReactNode;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-shimmer group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4ADE80] to-[#22c55e] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#4ADE80]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-8px_rgba(34,197,94,0.55)] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${className}`}
    >
      {icon && <span className="transition-transform duration-300 group-hover:rotate-90">{icon}</span>}
      {label}
    </button>
  );
}
