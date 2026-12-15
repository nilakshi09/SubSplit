import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SplitSquareHorizontal, Eye, EyeOff, Check, Mail, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';
import { useAuthStore } from '../stores/authStore';
import { api } from '../lib/api';
import { supabase } from '../lib/supabase';

// Hero.tsx word-stagger variants
const headlineContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const headlineWord = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function LoginPage() {
  const { status } = useAuth();
  const { fetchUser } = useAuthStore();
  const navigate = useNavigate();
  const toastShown = useRef(false);

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect authenticated users to dashboard
  useEffect(() => {
    if (status === 'authenticated') {
      navigate('/dashboard', { replace: true });
    }
  }, [status, navigate]);

  // Show error toast if redirected back from failed OAuth — guard against StrictMode double-fire
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('error') === 'auth_failed' && !toastShown.current) {
      toastShown.current = true;
      toast.error('Sign in failed. Please try again.');
      // Clean up URL
      window.history.replaceState({}, '', '/login');
    }
  }, []);

  const handleEmailAuth = async () => {
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (authMode === 'signup' && !name.trim()) {
      toast.error('Please enter your name');
      return;
    }

    setIsSubmitting(true);
    try {
      const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: { data: { name } }
        });
        if (error) throw error;
        if (!data.session) {
          toast.success('Account created! Please sign in.');
          setAuthMode('signin');
          setIsSubmitting(false);
          return;
        }
        const response = await fetch(`${BASE_URL}/api/auth/email-login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            supabaseToken: data.session.access_token,
            email,
            name,
          }),
        });
        const result = await response.json();
        if (result.token) {
          localStorage.setItem('subsplit_token', result.token);
          await fetchUser();
          navigate('/dashboard', { replace: true });
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error('Invalid email or password');
          } else {
            toast.error(error.message);
          }
          setIsSubmitting(false);
          return;
        }
        const response = await fetch(`${BASE_URL}/api/auth/email-login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            supabaseToken: data.session.access_token,
            email,
            name: data.user.user_metadata?.name || email.split('@')[0],
          }),
        });
        const result = await response.json();
        if (result.token) {
          localStorage.setItem('subsplit_token', result.token);
          await fetchUser();
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show nothing while checking auth to avoid flash
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-[#F7F7F5] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#4ADE80] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isSignup = authMode === 'signup';
  const inputClass =
    'w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] py-3 pl-10 pr-4 text-sm text-[#2D3748] placeholder-[#A0AEC0] transition-all duration-200 hover:border-[#CBD5E0] focus:border-[#4ADE80] focus:bg-white focus:shadow-[0_0_0_4px_rgba(74,222,128,0.12)] focus:outline-none';
  const iconClass =
    'pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A0AEC0] transition-colors group-focus-within/field:text-[#16a34a]';

  return (
    <div className="flex min-h-screen bg-[#F7F9F7]">
      {/* ── LEFT: brand panel ─────────────────────────────────── */}
      <div
        className="relative hidden w-1/2 flex-col justify-between overflow-hidden px-12 py-10 text-white md:flex lg:px-16"
        style={{ background: 'linear-gradient(140deg, #18212f 0%, #2D3748 45%, #1b3a2c 100%)' }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(at 20% 15%, rgba(74,222,128,0.18) 0px, transparent 45%), radial-gradient(at 85% 85%, rgba(74,222,128,0.12) 0px, transparent 45%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />

        {/* Logo */}
        <button onClick={() => navigate('/')} className="group relative z-10 flex w-fit items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4ADE80] to-[#22c55e] shadow-lg shadow-[#4ADE80]/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <SplitSquareHorizontal className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">SubSplit</span>
        </button>

        {/* Headline + preview */}
        <div className="relative z-10 max-w-md">
          <motion.h1
            variants={headlineContainer}
            initial="hidden"
            animate="show"
            className="mb-4 text-4xl font-bold leading-[1.1] tracking-tight lg:text-5xl"
          >
            {['Split', 'smarter.'].map((word) => (
              <motion.span key={word} variants={headlineWord} className="mr-[0.25em] inline-block">
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              variants={headlineWord}
              className="inline-block bg-gradient-to-r from-[#4ADE80] to-[#86EFAC] bg-clip-text text-transparent"
            >
              Together.
            </motion.span>
          </motion.h1>
          <p className="text-base leading-relaxed text-white/60 lg:text-lg">
            SubSplit reads your billing emails and settles the math with your group — silently, every month.
          </p>

          {/* Floating product preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-10"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/30 backdrop-blur-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E50914] text-sm font-bold shadow-md">N</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">Netflix charged</p>
                  <p className="text-xs text-white/50">Detected from Gmail · just now</p>
                </div>
                <span className="text-sm font-bold">₹649</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <div className="flex -space-x-2">
                  {['#4ADE80', '#60A5FA', '#FBBF24', '#F87171'].map((c, i) => (
                    <div
                      key={c}
                      className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#26303f] text-[10px] font-semibold"
                      style={{ background: c }}
                    >
                      {['A', 'J', 'M', 'K'][i]}
                    </div>
                  ))}
                </div>
                <span className="rounded-full bg-[#4ADE80]/15 px-2.5 py-1 text-xs font-semibold text-[#86EFAC]">
                  ₹162 each
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.4 }}
              className="absolute -right-4 -top-4 flex items-center gap-1.5 rounded-full bg-[#4ADE80] px-3 py-1 text-xs font-semibold text-[#14532d] shadow-lg shadow-[#4ADE80]/30"
            >
              <Check size={12} strokeWidth={3} />
              Balances updated
            </motion.div>
          </motion.div>
        </div>

        {/* Feature row */}
        <div className="relative z-10 flex flex-wrap gap-2">
          {['Gmail integration', 'Auto-detection', 'One-tap payments'].map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75 backdrop-blur transition-colors hover:border-[#4ADE80]/40 hover:text-white"
            >
              <Check size={12} className="text-[#4ADE80]" />
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* ── RIGHT: auth form ─────────────────────────────────── */}
      <div className="relative flex w-full items-center justify-center overflow-hidden px-6 py-12 md:w-1/2">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.12) 0%, transparent 70%)', filter: 'blur(30px)' }}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[400px]"
        >
          {/* Mobile logo */}
          <button onClick={() => navigate('/')} className="mb-8 flex items-center gap-2 md:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4ADE80] to-[#22c55e] shadow-md shadow-[#4ADE80]/30">
              <SplitSquareHorizontal className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-[#2D3748]">SubSplit</span>
          </button>

          <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 shadow-[0_24px_60px_-28px_rgba(16,24,40,0.25)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={authMode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mb-6"
              >
                <h1 className="text-2xl font-bold tracking-tight text-[#2D3748]">
                  {isSignup ? 'Create your account' : 'Welcome back'}
                </h1>
                <p className="mt-1 text-sm text-[#718096]">
                  {isSignup ? 'Start splitting subscriptions in under 2 minutes.' : 'Sign in to see your groups and balances.'}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Sign in / Sign up segmented toggle */}
            <div className="mb-6 grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] p-1">
              {(['signin', 'signup'] as const).map((mode) => {
                const active = authMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAuthMode(mode)}
                    className={`relative rounded-lg py-2 text-sm font-medium transition-colors ${
                      active ? 'text-[#2D3748]' : 'text-[#718096] hover:text-[#2D3748]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="auth-toggle"
                        className="absolute inset-0 rounded-lg bg-white shadow-[0_1px_3px_rgba(16,24,40,0.12)] ring-1 ring-[#E2E8F0]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{mode === 'signin' ? 'Sign in' : 'Sign up'}</span>
                  </button>
                );
              })}
            </div>

            {/* Google */}
            <button
              type="button"
              onClick={() => api.auth.googleLogin()}
              className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#2D3748] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4ADE80]/50 hover:shadow-[0_10px_24px_-12px_rgba(16,24,40,0.25)] active:translate-y-0"
            >
              <svg width="18" height="18" viewBox="0 0 48 48" className="transition-transform duration-300 group-hover:scale-110">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Continue with Google
            </button>
            <p className="mt-2 text-center text-[11px] text-[#A0AEC0]">Recommended — enables automatic Gmail detection</p>

            {/* Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E2E8F0]" />
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#A0AEC0]">or with email</span>
              <div className="h-px flex-1 bg-[#E2E8F0]" />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleEmailAuth();
              }}
              className="space-y-4"
            >
              <AnimatePresence initial={false}>
                {isSignup && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <label className="mb-1.5 block text-xs font-medium text-[#4A5568]">Full name</label>
                    <div className="group/field relative">
                      <User size={16} className={iconClass} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#4A5568]">Email</label>
                <div className="group/field relative">
                  <Mail size={16} className={iconClass} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-medium text-[#4A5568]">Password</label>
                  {!isSignup && (
                    <button
                      type="button"
                      className="text-xs font-medium text-[#16a34a] transition-colors hover:text-[#22c55e] hover:underline"
                      onClick={() => toast('Use Google sign-in to reset password', { icon: 'ℹ️' })}
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="group/field relative">
                  <Lock size={16} className={iconClass} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#A0AEC0] transition-colors hover:bg-[#F0FDF4] hover:text-[#16a34a]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shimmer group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4ADE80] to-[#22c55e] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4ADE80]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-8px_rgba(34,197,94,0.55)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Please wait…
                  </>
                ) : (
                  <>
                    {isSignup ? 'Create account' : 'Sign in'}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </>
                )}
              </button>
            </form>

            {isSignup && (
              <p className="mt-4 text-center text-xs text-[#718096]">
                By creating an account, you agree to our{' '}
                <span className="cursor-pointer font-medium text-[#16a34a] hover:underline">Terms</span> and{' '}
                <span className="cursor-pointer font-medium text-[#16a34a] hover:underline">Privacy Policy</span>.
              </p>
            )}
          </div>

          <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#A0AEC0]">
            <Lock size={12} />
            We only read billing emails — never your personal mail.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
