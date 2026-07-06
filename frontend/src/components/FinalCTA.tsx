import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FadeInOnScroll from './FadeInOnScroll';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  return (
    <section id="cta" className="app-bg py-24 px-6 relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 0.9, 1],
          x: ['-50%', '-45%', '-55%', '-50%'],
          y: ['-50%', '-55%', '-45%', '-50%'],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[500px] h-[500px] rounded-full bg-mint/5 blur-3xl absolute top-1/2 left-1/2 pointer-events-none z-0"
      />

      <FadeInOnScroll className="max-w-xl mx-auto text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#2D3748] via-[#4ADE80] to-[#2D3748] bg-clip-text text-transparent mb-3 text-shimmer-animate heading-hover">
          Stop being the one who fronts it.
        </h2>
        <p className="text-base text-slate-500 mb-8">
          Join thousands of friend groups who've made subscription splitting invisible.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="flex-1 px-5 py-3.5 rounded-xl border-2 border-[#E2E8F0] bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#4ADE80] focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
          />
          <motion.button
            onClick={() => navigate('/login')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group bg-gradient-to-r from-mint via-[#22c55e] to-mint bg-[length:200%_auto] hover:bg-[position:100%_0] text-white font-semibold text-sm px-6 py-3.5 rounded-xl shadow-md shadow-mint/25 hover:shadow-[0_8px_30px_rgba(74,222,128,0.4)] transition-all duration-500 whitespace-nowrap inline-flex items-center justify-center gap-1.5"
          >
            Create Free Account <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>
        <p className="text-xs text-[#718096] flex items-center justify-center gap-4 mt-2">
          <span className="flex items-center gap-1">💳 No credit card</span>
          <span className="flex items-center gap-1">✨ No catch</span>
          <span className="flex items-center gap-1">⏱️ Takes 2 minutes</span>
        </p>
      </FadeInOnScroll>
      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
