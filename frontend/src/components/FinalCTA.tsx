import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CreditCard, Sparkles, Timer } from 'lucide-react';
import FadeInOnScroll from './FadeInOnScroll';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  return (
    <section id="cta" className="app-bg relative overflow-hidden px-6 py-24">
      <FadeInOnScroll className="relative mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[32px] border border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] via-white to-[#ECFDF5] px-6 py-16 text-center shadow-[0_30px_70px_-40px_rgba(34,197,94,0.5)] md:py-20">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.25) 0%, transparent 70%)', filter: 'blur(20px)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.18) 0%, transparent 70%)', filter: 'blur(20px)' }}
          />

          <div className="relative mx-auto max-w-xl">
            <h2 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-slate-800 md:text-[44px]">
              Stop being the one who{' '}
              <span className="bg-gradient-to-r from-[#22c55e] to-[#4ADE80] bg-clip-text text-transparent">fronts it.</span>
            </h2>
            <p className="mb-8 text-base text-slate-500 md:text-lg">
              Join thousands of friend groups who've made subscription splitting invisible.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                navigate('/login');
              }}
              className="mx-auto flex max-w-md flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_12px_30px_-18px_rgba(16,24,40,0.3)] transition-all focus-within:border-[#4ADE80] focus-within:shadow-[0_0_0_4px_rgba(74,222,128,0.12)] sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 bg-transparent px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="btn-shimmer group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#4ADE80] to-[#22c55e] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#4ADE80]/30 transition-all duration-300 hover:shadow-[0_10px_24px_-8px_rgba(34,197,94,0.6)]"
              >
                Create Free Account
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
              {[
                { icon: CreditCard, label: 'No credit card' },
                { icon: Sparkles, label: 'No catch' },
                { icon: Timer, label: 'Takes 2 minutes' },
              ].map((b) => (
                <span key={b.label} className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 ring-1 ring-[#E2E8F0]">
                  <b.icon size={12} className="text-[#16a34a]" />
                  {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </FadeInOnScroll>
    </section>
  );
}
