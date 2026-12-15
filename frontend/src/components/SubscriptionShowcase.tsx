import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SUBSCRIPTIONS } from '../data/constants';
import { getServiceLogo } from './subscriptions/SubscriptionCard';

export default function SubscriptionShowcase() {
  return (
    <section className="relative overflow-hidden bg-bg px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Auto-detection"
          title="Recognizes every recurring charge"
          subtitle="Netflix on the 14th. Spotify on the 3rd. SubSplit learns the pattern and never asks twice."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SUBSCRIPTIONS.map((sub, i) => {
            const logo = getServiceLogo(sub.name);
            const share = (parseFloat(sub.price.replace('$', '')) / sub.members).toFixed(2);
            return (
              <motion.div
                key={sub.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group relative cursor-default overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:shadow-[0_20px_44px_-22px_rgba(34,197,94,0.4)]"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      style={logo.svg ? { background: logo.bg } : { backgroundColor: sub.color }}
                    >
                      {logo.svg ? (
                        <div className="h-6 w-6" dangerouslySetInnerHTML={{ __html: logo.svg }} />
                      ) : (
                        <span className="text-sm font-bold text-white">{sub.name[0]}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{sub.name}</p>
                      <p className="text-xs text-slate-400">Monthly</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[11px] font-semibold text-[#16a34a] ring-1 ring-[#BBF7D0]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    </span>
                    Active
                  </span>
                </div>

                <div className="flex items-end justify-between border-t border-[#EEF2F0] pt-4">
                  <div>
                    <p className="text-2xl font-bold tracking-tight text-slate-800">{sub.price}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                      <Users size={12} /> split {sub.members} ways
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#F7F9F7] px-3 py-1.5 text-sm font-semibold text-[#16a34a] ring-1 ring-[#E2E8F0] transition-all duration-300 group-hover:bg-[#4ADE80] group-hover:text-white group-hover:ring-[#4ADE80]">
                    ${share} each
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
