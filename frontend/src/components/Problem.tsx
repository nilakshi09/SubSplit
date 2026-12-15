import { motion } from 'framer-motion';
import { MessageCircle, Clock3 } from 'lucide-react';
import FadeInOnScroll from './FadeInOnScroll';

const reminders = [
  { name: 'You', color: '#4ADE80', msg: 'Hey, Netflix is $15.99 this month. Can you Venmo me $3.99?', time: '2:34 PM', status: 'Seen' },
  { name: 'You', color: '#4ADE80', msg: 'Just a reminder about Netflix 🙏', time: 'Yesterday', status: 'No response' },
  { name: 'You', color: '#4ADE80', msg: 'Guys?? Spotify was due 3 days ago…', time: 'Mon', status: 'No response' },
];

export default function Problem() {
  return (
    <section className="relative overflow-hidden bg-bg px-6 py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div>
          <FadeInOnScroll>
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-red-100 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-500">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              The problem
            </span>
            <h2 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-slate-800 md:text-[42px]">
              The invisible tab that{' '}
              <span className="bg-gradient-to-r from-[#22c55e] to-[#4ADE80] bg-clip-text text-transparent">never closes</span>
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.15}>
            <p className="mb-4 text-lg font-medium text-slate-700">
              Someone in your group is quietly subsidizing everyone else. Every month. Without saying a word.
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.3}>
            <p className="text-base leading-relaxed text-slate-500">
              Splitwise needs you to log it. Group chats get ignored. Venmo reminders feel awkward. So nothing happens —
              and the imbalance compounds.
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.4}>
            <div className="mt-8 grid max-w-sm grid-cols-2 gap-3">
              {[
                { v: '₹2,400+', l: 'fronted per year, on average' },
                { v: '3 of 4', l: 'reminders go unanswered' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9F7] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4ADE80]/40 hover:bg-white hover:shadow-md"
                >
                  <p className="text-2xl font-bold tracking-tight text-slate-800">{s.v}</p>
                  <p className="mt-1 text-xs text-slate-500">{s.l}</p>
                </div>
              ))}
            </div>
          </FadeInOnScroll>
        </div>

        {/* Chat mock */}
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-br from-[#F0FDF4] to-transparent" />
          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_24px_60px_-30px_rgba(16,24,40,0.3)]">
            <div className="mb-4 flex items-center gap-3 border-b border-[#EEF2F0] pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#16a34a] ring-1 ring-[#BBF7D0]">
                <MessageCircle size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-800">Flatmates 🏠</p>
                <p className="text-xs text-slate-400">4 members · muted by 2</p>
              </div>
            </div>
            <div className="space-y-3">
              {reminders.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="group ml-auto w-[88%] rounded-2xl rounded-tr-md border border-[#BBF7D0] bg-[#F0FDF4] p-3.5 transition-all duration-300 hover:-translate-x-1 hover:shadow-md"
                >
                  <p className="text-sm leading-relaxed text-slate-700">{r.msg}</p>
                  <div className="mt-2 flex items-center justify-end gap-2 text-[11px] text-slate-400">
                    <span>{r.time}</span>
                    <span className="flex items-center gap-1 text-slate-400 transition-colors group-hover:text-red-400">
                      <Clock3 size={11} />
                      {r.status}
                    </span>
                  </div>
                </motion.div>
              ))}
              <div className="flex items-center gap-1.5 pl-1 pt-1 text-xs text-slate-400">
                <span className="flex gap-0.5">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: d * 0.2 }}
                      className="h-1.5 w-1.5 rounded-full bg-slate-300"
                    />
                  ))}
                </span>
                Jake is typing… then stopped
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
