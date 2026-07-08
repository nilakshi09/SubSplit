import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function CountUp({ to = 50, suffix = '', duration = 1.5 }: { to: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;
    const animate = (time: number) => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / (duration * 1000), 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * to));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(to);
      }
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen flex flex-col items-center justify-center app-bg px-6 pt-16 pb-12 relative overflow-hidden">
      {/* Premium animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

        {/* Large slow-moving gradient orbs — slate/neutral, NOT green */}
        <motion.div
          animate={{ 
            x: [0, 60, 20, 0], 
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.95, 1]
          }}
          transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(203,213,225,0.25) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />
        <motion.div
          animate={{ 
            x: [0, -50, -20, 0], 
            y: [0, 30, -20, 0],
            scale: [1, 0.9, 1.05, 1]
          }}
          transition={{ repeat: Infinity, duration: 25, ease: 'easeInOut', delay: 5 }}
          className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(148,163,184,0.2) 0%, transparent 70%)',
            filter: 'blur(50px)'
          }}
        />
        <motion.div
          animate={{ 
            x: [0, 30, -30, 0], 
            y: [0, -30, 30, 0]
          }}
          transition={{ repeat: Infinity, duration: 30, ease: 'easeInOut', delay: 10 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full"
          style={{ 
            background: 'radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)',
            filter: 'blur(40px)'
          }}
        />

        {/* Floating geometric shapes */}
        <motion.div
          animate={{ 
            rotate: [0, 360],
            y: [0, -30, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 30, ease: 'linear' },
            y: { repeat: Infinity, duration: 8, ease: 'easeInOut' }
          }}
          className="absolute top-24 right-[15%] w-16 h-16 border-2 border-[#E2E8F0] rounded-2xl opacity-60"
        />
        <motion.div
          animate={{ 
            rotate: [0, -360],
            y: [0, 25, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 40, ease: 'linear' },
            y: { repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 2 }
          }}
          className="absolute bottom-40 left-[12%] w-10 h-10 border-2 border-[#CBD5E0] rounded-xl opacity-50"
        />
        <motion.div
          animate={{ 
            rotate: [0, 360],
            x: [0, 15, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 20, ease: 'linear' },
            x: { repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }
          }}
          className="absolute top-1/2 left-[8%] w-8 h-8 border border-[#E2E8F0] rounded-lg opacity-40"
        />
        <motion.div
          animate={{ 
            rotate: [45, 405],
            y: [0, -20, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 35, ease: 'linear' },
            y: { repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 3 }
          }}
          className="absolute top-36 left-[20%] w-6 h-6 border border-[#CBD5E0] rounded opacity-40"
          style={{ transform: 'rotate(45deg)' }}
        />
        <motion.div
          animate={{ 
            rotate: [0, -360],
            x: [0, -20, 0],
            y: [0, 15, 0]
          }}
          transition={{ 
            rotate: { repeat: Infinity, duration: 45, ease: 'linear' },
            x: { repeat: Infinity, duration: 9, ease: 'easeInOut' },
            y: { repeat: Infinity, duration: 7, ease: 'easeInOut', delay: 2 }
          }}
          className="absolute bottom-48 right-[20%] w-12 h-12 border border-[#E2E8F0] rounded-2xl opacity-45"
        />

        {/* Floating dots grid — subtle */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, i % 2 === 0 ? -15 : 15, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ 
              repeat: Infinity, 
              duration: 6 + i * 1.5, 
              ease: 'easeInOut',
              delay: i * 0.8
            }}
            className="absolute rounded-full"
            style={{
              width: i % 3 === 0 ? '6px' : i % 3 === 1 ? '4px' : '8px',
              height: i % 3 === 0 ? '6px' : i % 3 === 1 ? '4px' : '8px',
              backgroundColor: i % 2 === 0 ? '#CBD5E0' : '#4ADE80',
              left: `${15 + i * 13}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
          />
        ))}

        {/* Animated dashed circle */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-[0.04]"
          style={{ 
            border: '1px dashed #2D3748',
          }}
        />
        <motion.div
          animate={{ rotate: [0, -360] }}
          transition={{ repeat: Infinity, duration: 80, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-[0.03]"
          style={{ 
            border: '1px dashed #2D3748',
          }}
        />

        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `
              linear-gradient(#2D3748 1px, transparent 1px),
              linear-gradient(90deg, #2D3748 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />

        {/* Top-right decorative corner */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-64 h-64 opacity-30"
          style={{
            background: 'radial-gradient(circle at top right, rgba(74,222,128,0.12) 0%, transparent 60%)'
          }}
        />
        
        {/* Bottom-left decorative corner */}
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-0 left-0 w-64 h-64 opacity-20"
          style={{
            background: 'radial-gradient(circle at bottom left, rgba(203,213,225,0.3) 0%, transparent 60%)'
          }}
        />

      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block"
        >
          <motion.span
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2 bg-white border border-[#4ADE80]/30 text-sm text-slate-600 px-4 py-1.5 rounded-full mb-6 shadow-sm shadow-[#4ADE80]/10 cursor-default"
          >
            <span className="text-mint text-xs">&#10022;</span>
            No more chasing friends for $2.50
          </motion.span>
        </motion.div>

        <motion.h1
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.2 },
            },
          }}
          initial="hidden"
          animate="show"
          className="text-4xl sm:text-5xl md:text-[56px] font-bold text-slate-800 leading-[1.1] tracking-tight mb-6 heading-hover"
        >
          <span className="inline-block">
            {['Your', 'subscriptions.'].map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="inline-block mr-[0.25em] last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </span>
          <br />
          <span className="inline-block">
            {['Split', 'automatically.'].map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className="inline-block mr-[0.25em] last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          SubSplit reads your billing emails and settles the math with your group — silently,
          every month, without anyone lifting a finger.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <motion.button
            onClick={() => navigate('/login')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-2 bg-gradient-to-r from-mint via-[#22c55e] to-mint bg-[length:200%_auto] hover:bg-[position:100%_0] text-white font-semibold px-8 py-3.5 rounded-full shadow-lg shadow-mint/25 hover:shadow-[0_8px_30px_rgba(74,222,128,0.4)] transition-all duration-500"
          >
            Sign Up Free{' '}
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </motion.button>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.02 }}
            className="border-draw-btn inline-flex items-center gap-2 border border-slate-800 text-slate-800 font-semibold px-8 py-3.5 rounded-full hover:bg-slate-800 hover:text-white transition-colors"
          >
            See How It Works
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500 mb-16"
        >
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-mint" />
            <CountUp to={0} /> manual entries
          </span>
          <span className="text-slate-200">&middot;</span>
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-mint" />
            Works with <CountUp to={50} suffix="+" /> services
          </span>
          <span className="text-slate-200">&middot;</span>
          <span className="flex items-center gap-1.5">
            <Check size={14} className="text-mint" />
            Free forever plan
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
        >
          <motion.div
            animate={{
              y: [-8, 8, -8],
              rotate: [-1, 1, -1],
              boxShadow: [
                '0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04)',
                '0 25px 35px -5px rgba(74,222,128,0.15), 0 10px 15px -6px rgba(74,222,128,0.1)',
                '0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block w-full max-w-sm rounded-2xl"
          >
            <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-200 ring-1 ring-black/5 p-6 mx-auto text-left">
              <motion.div
                initial={{ x: '-150%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 1.2, delay: 0.9, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent -skew-x-12 pointer-events-none z-10"
              />

              <div className="flex items-center justify-between mb-4 relative z-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                    N
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">Netflix</p>
                    <p className="text-xs text-slate-500">Monthly charge detected</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-slate-800">$15.99</span>
              </div>

              <div className="border-t border-slate-200 pt-4 mb-4 relative z-0">
                <p className="text-xs text-slate-500 mb-2">Splitting with 4 members</p>
                <motion.div
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.15, delayChildren: 0.9 } },
                  }}
                  initial="hidden"
                  animate="show"
                  className="flex items-center gap-2"
                >
                  {['A', 'J', 'M', 'K'].map((initial, i) => (
                    <motion.div
                      key={initial}
                      variants={{
                        hidden: { scale: 0, opacity: 0 },
                        show: {
                          scale: 1,
                          opacity: 1,
                          transition: { type: 'spring', stiffness: 300, damping: 20 },
                        },
                      }}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shadow-sm"
                      style={{
                        backgroundColor:
                          i === 0 ? '#4ADE80' : i === 1 ? '#60A5FA' : i === 2 ? '#FBBF24' : '#F87171',
                      }}
                    >
                      {initial}
                    </motion.div>
                  ))}
                  <span className="ml-2 text-sm font-semibold text-mint">$3.99 each</span>
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  scale: [1, 1.02, 1],
                  boxShadow: [
                    '0 4px 6px -1px rgba(74,222,128,0.2)',
                    '0 10px 15px -3px rgba(74,222,128,0.35)',
                    '0 4px 6px -1px rgba(74,222,128,0.2)',
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut',
                }}
                className="w-full bg-mint text-white text-sm font-semibold py-2.5 rounded-xl transition-shadow relative z-0"
              >
                Settle Up
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
