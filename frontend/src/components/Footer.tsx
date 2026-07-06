import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer className="bg-bg border-t border-slate-200 py-10 px-6 relative">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <motion.a
            href="#"
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="flex items-center gap-0.5 text-lg font-bold text-slate-800"
          >
            SubSplit<span className="text-mint">.</span>
          </motion.a>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-800 transition-colors nav-link-hover py-0.5">Privacy</a>
            <a href="#" className="hover:text-slate-800 transition-colors nav-link-hover py-0.5">Terms</a>
            <a href="#" className="hover:text-slate-800 transition-colors nav-link-hover py-0.5">Contact</a>
          </div>
          <p className="text-xs text-slate-400">Made for friend groups everywhere.</p>
        </div>
      </footer>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ scale: 1.1, boxShadow: '0 8px 25px rgba(74,222,128,0.4)' }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-mint text-white flex items-center justify-center shadow-lg shadow-mint/30 transition-shadow cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
