import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.tagName === 'INPUT' ||
          target.closest('a') ||
          target.closest('button') ||
          target.getAttribute('role') === 'button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', updateMouse);
    return () => window.removeEventListener('mousemove', updateMouse);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block rounded-full bg-mint/60 backdrop-blur-[1px]"
      animate={{
        x: mousePosition.x - (isHovering ? 20 : 10),
        y: mousePosition.y - (isHovering ? 20 : 10),
        width: isHovering ? 40 : 20,
        height: isHovering ? 40 : 20,
      }}
      transition={{
        type: 'spring',
        stiffness: 500,
        damping: 28,
        mass: 0.5,
      }}
    />
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <CustomCursor />
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-mint shadow-[0_0_10px_rgba(74,222,128,0.8)] z-[100] origin-left"
      />
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`sticky top-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-[#E2E8F0]/50'
            : 'bg-bg/80 backdrop-blur-lg border-b border-slate-200'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.a
            href="#"
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="flex items-center gap-0.5 text-xl font-bold text-slate-800"
          >
            SubSplit<span className="text-mint">.</span>
          </motion.a>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors nav-link-hover py-1"
            >
              How it Works
            </a>
            <a
              href="#pricing"
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors nav-link-hover py-1"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-sm text-slate-500 hover:text-slate-800 transition-colors nav-link-hover py-1"
            >
              FAQ
            </a>
          </div>

          <div className="hidden md:block">
            <motion.button
              onClick={() => navigate('/login')}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-shimmer inline-flex items-center gap-2 bg-mint text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md shadow-mint/25 hover:shadow-[0_0_20px_rgba(74,222,128,0.4)] transition-all"
            >
              Sign Up Free
            </motion.button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-slate-800 p-2"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-slate-800"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-0.5 bg-slate-800"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-slate-800"
              />
            </div>
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-slate-200 bg-bg"
            >
              <div className="px-6 py-4 space-y-3">
                <a
                  href="#how-it-works"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm text-slate-500 hover:text-slate-800"
                >
                  How it Works
                </a>
                <a
                  href="#pricing"
                  onClick={() => setMobileOpen(false)}
                  className="block text-slate-500 hover:text-slate-800 text-sm"
                >
                  Pricing
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm text-slate-500 hover:text-slate-800"
                >
                  FAQ
                </a>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 bg-mint text-white text-sm font-semibold px-5 py-2.5 rounded-full"
                >
                  Sign Up Free
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
