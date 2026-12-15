import { motion } from 'framer-motion';
import { Mail, Users, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';

const steps = [
  {
    num: '01',
    icon: Mail,
    title: 'Connect Gmail',
    desc: 'SubSplit scans incoming billing emails to detect subscription charges automatically.',
    tint: 'bg-blue-50 text-blue-500 ring-blue-100',
  },
  {
    num: '02',
    icon: Users,
    title: 'Assign your group',
    desc: 'Tell us who shares each subscription and how to split it. Takes 30 seconds.',
    tint: 'bg-violet-50 text-violet-500 ring-violet-100',
  },
  {
    num: '03',
    icon: Zap,
    title: 'It runs itself',
    desc: 'Every time a charge lands, balances update and reminders go out with a one-tap payment link.',
    tint: 'bg-[#F0FDF4] text-[#16a34a] ring-[#BBF7D0]',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="app-bg relative scroll-mt-16 overflow-hidden px-6 py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How it works"
          title="Set it up once. Never think about it again."
          subtitle="Three steps, two minutes, zero awkward messages."
        />

        <div className="relative grid gap-6 md:grid-cols-3">
          {/* connector line */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-[52px] hidden h-px md:block">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left border-t-2 border-dashed border-[#4ADE80]/40"
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group relative h-full overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-7 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#4ADE80]/40 hover:shadow-[0_24px_50px_-24px_rgba(34,197,94,0.4)]"
            >
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute -right-4 -top-6 select-none text-[96px] font-black leading-none text-slate-100 transition-colors duration-300 group-hover:text-[#F0FDF4]">
                {step.num}
              </span>

              <div
                className={`relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${step.tint}`}
              >
                <step.icon size={22} />
              </div>
              <p className="relative mb-1 text-xs font-semibold uppercase tracking-wider text-[#16a34a]">Step {step.num}</p>
              <h3 className="relative mb-2 text-lg font-semibold text-slate-800">{step.title}</h3>
              <p className="relative text-sm leading-relaxed text-slate-500">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
