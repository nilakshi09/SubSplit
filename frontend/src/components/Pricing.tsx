import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import FadeInOnScroll from './FadeInOnScroll';

function CountUpPrice({ price }: { price: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const target = parseInt(price.replace('$', '')) || 0;

  useEffect(() => {
    if (!isInView || target === 0) {
      setCount(target);
      return;
    }
    let startTime: number;
    let animationFrame: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / 1000, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, target]);

  return <span ref={ref}>${count}</span>;
}

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    features: ['Up to 2 subscriptions', '1 group', 'Email notifications'],
    popular: false,
  },
  {
    name: 'Split',
    price: '$3',
    period: '/mo',
    features: ['Unlimited subscriptions', 'Unlimited groups', 'Auto-reminders', 'Payment links'],
    popular: true,
  },
  {
    name: 'Family',
    price: '$6',
    period: '/mo',
    features: ['Everything in Split', 'Priority support', 'Custom split rules'],
    popular: false,
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="pricing" className="bg-bg py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <FadeInOnScroll className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 heading-hover">
            Simple pricing. Free to start.
          </h2>
        </FadeInOnScroll>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
              whileHover={{ y: -8 }}
              className={`relative card-premium p-8 h-full transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-[#4ADE80] shadow-[0_8px_40px_rgba(74,222,128,0.2)] -mt-2 animate-border-glow bg-gradient-to-b from-[#F0FDF4] to-white'
                  : 'hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <motion.span
                  animate={{
                    scale: [1, 1.06, 1],
                    boxShadow: [
                      '0 0 10px rgba(74,222,128,0.4)',
                      '0 0 20px rgba(74,222,128,0.8)',
                      '0 0 10px rgba(74,222,128,0.4)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 bg-mint text-white text-xs font-semibold px-3 py-1 rounded-full cursor-default"
                >
                  Most Popular
                </motion.span>
              )}
              <h3 className="text-lg font-semibold text-slate-800 mb-1">{plan.name}</h3>
              <p className="text-4xl font-bold text-[#2D3748] mb-6">
                <CountUpPrice price={plan.price} />
                <span className="text-base font-normal text-slate-500">{plan.period}</span>
              </p>
              <motion.ul
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 + i * 0.15 } },
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-3"
              >
                {plan.features.map((f) => (
                  <motion.li
                    key={f}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                    }}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <motion.span
                      variants={{
                        hidden: { scale: 0 },
                        show: { scale: 1, transition: { type: 'spring', stiffness: 400 } },
                      }}
                      className="flex-shrink-0"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#4ADE80]/10 flex items-center justify-center">
                        <Check size={14} className="text-[#4ADE80]" />
                      </span>
                    </motion.span>
                    {f}
                  </motion.li>
                ))}
              </motion.ul>
              <motion.button
                onClick={() => navigate('/login')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-8 w-full block text-center font-semibold text-sm py-3 rounded-xl transition-all duration-300 ${
                  plan.popular
                    ? 'btn-shimmer bg-mint text-white shadow-lg shadow-[#4ADE80]/30 hover:shadow-[0_8px_30px_rgba(74,222,128,0.4)]'
                    : 'border-2 border-[#E2E8F0] text-[#2D3748] hover:border-[#4ADE80]/50 bg-white'
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
