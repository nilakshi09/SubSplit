import { ReactNode } from 'react';
import FadeInOnScroll from './FadeInOnScroll';

/** Eyebrow pill + title + subtitle, used by every landing section. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'center' | 'left';
  dark?: boolean;
}) {
  return (
    <FadeInOnScroll className={`mb-14 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}`}>
      <span
        className={`mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
          dark
            ? 'border border-white/10 bg-white/5 text-[#86EFAC]'
            : 'border border-[#BBF7D0] bg-[#F0FDF4] text-[#16a34a]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
        {eyebrow}
      </span>
      <h2
        className={`text-3xl font-bold leading-tight tracking-tight md:text-[42px] ${dark ? 'text-white' : 'text-slate-800'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${dark ? 'text-white/60' : 'text-slate-500'}`}>{subtitle}</p>
      )}
    </FadeInOnScroll>
  );
}
