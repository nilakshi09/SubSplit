import { motion } from 'framer-motion';
import FadeInOnScroll from './FadeInOnScroll';

export default function Problem() {
  return (
    <section className="bg-bg py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <FadeInOnScroll delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#2D3748] to-[#4ADE80] bg-clip-text text-transparent leading-tight mb-2 heading-hover">
              The invisible tab that never closes
            </h2>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.25}>
            <p className="text-lg text-slate-800 font-medium">
              Someone in your group is quietly subsidizing everyone else. Every month. Without saying
              a word.
            </p>
          </FadeInOnScroll>
          <FadeInOnScroll delay={0.4}>
            <p className="text-base text-slate-500 leading-relaxed">
              Splitwise needs you to log it. Group chats get ignored. Venmo reminders feel awkward. So
              nothing happens — and the imbalance compounds.
            </p>
          </FadeInOnScroll>
        </div>

        <div className="space-y-4">
          {[
            { name: 'You', msg: 'Hey, Netflix is $15.99 this month. Can you Venmo me $3.99?', time: '2:34 PM' },
            { name: 'Jake', msg: 'Hey, Netflix is $15.99 this month. Can you Venmo me $3.99?', time: '2:34 PM' },
            { name: 'Maria', msg: 'Hey, Netflix is $15.99 this month. Can you Venmo me $3.99?', time: '2:34 PM' },
          ].map((reminder, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40, scale: 0.95, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.2, ease: 'easeOut' }}
              whileHover={{ y: -3, x: -3 }}
              className="bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/80 p-5 shadow-md hover:shadow-xl transition-shadow relative overflow-hidden group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center text-xs font-semibold text-slate-500 group-hover:bg-mint/20 group-hover:text-mint transition-colors">
                  {reminder.name[0]}
                </div>
                <span className="text-sm font-medium text-slate-800">{reminder.name}</span>
                <span className="text-xs text-slate-400 ml-auto">{reminder.time}</span>
              </div>
              <p className="text-sm text-slate-500 pl-9 leading-relaxed">{reminder.msg}</p>
              <div className="flex items-center gap-1.5 mt-3 pl-9">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-300 group-hover:border-red-400 transition-colors" />
                <span className="text-xs text-slate-400 flex items-center">
                  No response
                  <span className="inline-block w-1 h-3 bg-slate-400 ml-1.5 animate-blink" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
