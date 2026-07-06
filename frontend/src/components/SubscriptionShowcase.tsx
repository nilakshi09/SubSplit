import { motion } from 'framer-motion';
import FadeInOnScroll from './FadeInOnScroll';
import { SUBSCRIPTIONS } from '../data/constants';

export default function SubscriptionShowcase() {
  return (
    <section className="bg-bg py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <FadeInOnScroll className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 heading-hover">
            Recognizes every recurring charge
          </h2>
          <p className="text-base text-slate-500 max-w-xl mx-auto">
            Netflix on the 14th. Spotify on the 3rd. SubSplit learns the pattern and never asks
            twice.
          </p>
        </FadeInOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SUBSCRIPTIONS.map((sub, i) => (
            <motion.div
              key={sub.name}
              initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="card-premium p-5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:border-[#4ADE80]/40 transition-all duration-300 group cursor-default"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold group-hover:shadow-[0_0_15px_rgba(74,222,128,0.5)] transition-shadow duration-300"
                    style={{ backgroundColor: sub.color }}
                  >
                    {sub.name[0]}
                  </div>
                  <span className="font-semibold text-slate-800 text-sm">{sub.name}</span>
                </div>
                <motion.span
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="w-2 h-2 rounded-full bg-mint badge-pulse"
                />
              </div>
              <div className="flex items-center justify-between overflow-hidden py-1">
                <span className="text-xl font-bold text-[#2D3748] group-hover:text-mint transition-colors duration-300">
                  {sub.price}
                </span>
                <span className="text-xs text-[#16a34a] bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-1 rounded-full transform translate-y-1.5 opacity-80 group-hover:translate-y-0 group-hover:opacity-100 group-hover:bg-mint/15 group-hover:text-slate-800 transition-all duration-300">
                  &divide; {sub.members} members
                </span>
              </div>
              <p className="text-sm text-[#16a34a] font-medium mt-2">Active</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
