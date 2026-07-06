import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import FadeInOnScroll from './FadeInOnScroll';
import { FAQ_ITEMS } from '../data/constants';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-bg py-24 px-6 relative overflow-hidden">
      <div className="max-w-2xl mx-auto">
        <FadeInOnScroll className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 heading-hover">
            Questions people actually ask
          </h2>
        </FadeInOnScroll>

        <motion.div
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="space-y-3"
        >
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.98 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
                }}
                className={`card-premium overflow-hidden relative transition-shadow ${isOpen ? 'bg-[#F0FDF4] border-[#4ADE80]/30' : ''}`}
              >
                <span
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-mint transition-transform duration-300 ease-out origin-top ${
                    isOpen ? 'scale-y-100' : 'scale-y-0'
                  }`}
                />
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#4ADE80]/5 transition-colors duration-200"
                >
                  <span className="text-sm font-semibold text-slate-800 pr-4">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="flex-shrink-0 text-slate-500"
                  >
                    <ChevronDown size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden bg-[#4ADE80]/[0.02]"
                    >
                      <motion.p
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -10, opacity: 0 }}
                        transition={{ duration: 0.2, delay: 0.05 }}
                        className="px-6 pb-4 text-sm text-[#718096] leading-relaxed pt-2 border-t border-slate-100"
                      >
                        {item.a}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
