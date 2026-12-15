import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SectionHeading from './SectionHeading';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    blurb: 'For trying it out with one group.',
    features: ['Up to 2 subscriptions', '1 group', 'Email notifications'],
    popular: false,
  },
  {
    name: 'Split',
    price: '$3',
    period: '/mo',
    blurb: 'Everything you need to never chase again.',
    features: ['Unlimited subscriptions', 'Unlimited groups', 'Auto-reminders', 'Payment links'],
    popular: true,
  },
  {
    name: 'Family',
    price: '$6',
    period: '/mo',
    blurb: 'For big households and power users.',
    features: ['Everything in Split', 'Priority support', 'Custom split rules'],
    popular: false,
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="pricing" className="app-bg relative scroll-mt-16 overflow-hidden px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Pricing" title="Simple pricing. Free to start." subtitle="No credit card needed. Upgrade only when your group grows." />

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                plan.popular
                  ? 'border-2 border-[#4ADE80] bg-gradient-to-b from-[#F0FDF4] to-white shadow-[0_24px_60px_-24px_rgba(34,197,94,0.45)] md:-my-3 md:py-11'
                  : 'border border-[#E2E8F0] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] hover:border-[#4ADE80]/40 hover:shadow-[0_20px_44px_-24px_rgba(16,24,40,0.25)]'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gradient-to-r from-[#4ADE80] to-[#22c55e] px-3 py-1 text-xs font-semibold text-white shadow-md shadow-[#4ADE80]/40">
                  <Sparkles size={12} /> Most Popular
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-800">{plan.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{plan.blurb}</p>
              <p className="mb-6 mt-5 flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight text-[#2D3748]">{plan.price}</span>
                <span className="text-base text-slate-500">{plan.period}</span>
              </p>
              <ul className="mb-8 space-y-3 border-t border-[#EEF2F0] pt-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] ring-1 ring-[#BBF7D0]">
                      <Check size={12} strokeWidth={3} className="text-[#16a34a]" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/login')}
                className={`mt-auto w-full rounded-xl py-3 text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'btn-shimmer bg-gradient-to-r from-[#4ADE80] to-[#22c55e] text-white shadow-lg shadow-[#4ADE80]/30 hover:shadow-[0_12px_30px_-8px_rgba(34,197,94,0.6)]'
                    : 'border border-[#E2E8F0] bg-white text-[#2D3748] hover:border-[#4ADE80] hover:bg-[#F0FDF4] hover:text-[#16a34a]'
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
