import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { Logo } from './Navbar';

const columns = [
  { title: 'Product', links: [{ label: 'How it Works', href: '#how-it-works' }, { label: 'Pricing', href: '#pricing' }, { label: 'FAQ', href: '#faq' }] },
  { title: 'Company', links: [{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }, { label: 'Contact', href: '#' }] },
];

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-[#E2E8F0] bg-bg px-6 pb-8 pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-10 md:flex-row md:justify-between">
            <div className="max-w-xs">
              <Logo />
              <p className="mt-4 text-sm leading-relaxed text-slate-500">
                Automatic subscription splitting for friend groups, flatmates and families.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12">
              {columns.map((col) => (
                <div key={col.title}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">{col.title}</p>
                  <ul className="space-y-2">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className="text-sm text-slate-600 transition-colors hover:text-[#16a34a]"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#EEF2F0] pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} SubSplit. All rights reserved.</p>
            <p>Made for friend groups everywhere 💚</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group fixed bottom-8 right-8 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#4ADE80] to-[#22c55e] text-white shadow-lg shadow-[#4ADE80]/30 transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_-8px_rgba(34,197,94,0.6)]"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} className="transition-transform group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
