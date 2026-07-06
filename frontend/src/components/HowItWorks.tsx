import { motion } from 'framer-motion';
import { Mail, Users, Zap } from 'lucide-react';
import FadeInOnScroll from './FadeInOnScroll';

const steps = [
  {
    num: '1',
    icon: Mail,
    title: 'Connect Gmail',
    desc: 'SubSplit scans incoming billing emails to detect subscription charges automatically.',
  },
  {
    num: '2',
    icon: Users,
    title: 'Assign your group',
    desc: 'Tell us who shares each subscription and how to split it. Takes 30 seconds.',
  },
  {
    num: '3',
    icon: Zap,
    title: 'It runs itself',
    desc: 'Every time a charge lands, balances update and reminders go out with a one-tap payment link.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="app-bg py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <FadeInOnScroll className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 heading-hover">
            Set it up once. Never think about it again.
          </h2>
        </FadeInOnScroll>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, i) => (
            <div key={step.num} className="relative">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="card-premium p-6 h-full hover:shadow-[0_20px_60px_rgba(74,222,128,0.15)] transition-all duration-300 relative overflow-hidden group"
              >
                <span className="absolute left-0 top-0 w-1 bg-mint h-0 group-hover:h-full transition-all duration-300 ease-out" />
                
                <div className="flex items-center gap-3 mb-4">
                  <motion.span
                    whileHover={{ rotate: 10 }}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-mint/15 text-mint font-bold text-sm shadow-[0_4px_12px_rgba(74,222,128,0.3)] group-hover:rotate-10 transition-transform duration-300 cursor-default"
                  >
                    {step.num}
                  </motion.span>
                  <div className="bg-[#F0FDF4] rounded-xl p-3 w-fit">
                    <step.icon size={20} className="text-slate-800 group-hover:text-mint transition-colors" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </motion.div>

              {i < 2 && (
                <div className="hidden md:block absolute -right-6 top-10 z-10 w-12 pointer-events-none">
                  <svg viewBox="0 0 48 12" fill="none" className="w-full overflow-visible">
                    <motion.path
                      d="M 0 6 Q 24 0 42 6"
                      stroke="#4ADE80"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                      strokeOpacity="0.4"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.3 }}
                    />
                    <motion.path
                      d="M 38 2 L 44 6 L 38 10"
                      stroke="#4ADE80"
                      strokeWidth="2"
                      strokeOpacity="0.4"
                      fill="none"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 1.2 + i * 0.3 }}
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
