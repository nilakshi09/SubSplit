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

  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE (hidden on mobile, visible on md+) */}
      <div
        className="w-1/2 hidden md:flex flex-col justify-center px-12 lg:px-16 relative overflow-hidden text-white"
        style={{ background: 'linear-gradient(135deg, #1a2332 0%, #2D3748 40%, #1e3a2e 100%)' }}
      >
        {/* Mesh overlay */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(at 30% 20%, rgba(74,222,128,0.2) 0px, transparent 50%), radial-gradient(at 70% 80%, rgba(74,222,128,0.1) 0px, transparent 50%)'
          }}
        />

        {/* Floating animated blobs — Hero.tsx pattern */}
        <motion.div
          className="absolute w-48 h-48 rounded-full bg-[#4ADE80]/10 blur-3xl"
          style={{ top: '20%', left: '10%' }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-64 h-64 rounded-full bg-[#4ADE80]/8 blur-3xl"
          style={{ bottom: '20%', right: '10%' }}
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute w-32 h-32 rounded-full bg-white/5 blur-3xl"
          style={{ top: '50%', left: '50%' }}
          animate={{ x: [0, 20, 0], y: [0, -30, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut', delay: 4 }}
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(74,222,128,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10 max-w-md">
          {/* SubSplit logo + tagline */}
          <div className="flex items-center gap-2.5 mb-8">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="w-12 h-12 bg-[#4ADE80] rounded-xl flex items-center justify-center shadow-lg shadow-[#4ADE80]/30"
            >
              <SplitSquareHorizontal className="w-5 h-5 text-white" />
            </motion.div>
            <span className="text-2xl font-bold tracking-tight text-white">SubSplit</span>
          </div>

          {/* Headline — EXACT Hero.tsx stagger pattern */}
          <motion.h1
            variants={headlineContainer}
            initial="hidden"
            animate="show"
            className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight"
          >
            {['Split', 'smarter.', 'Together.'].map((word) => (
              <motion.span
                key={word}
                variants={headlineWord}
                className={`inline-block mr-[0.25em] ${word === 'Together.' ? 'text-[#4ADE80]' : 'text-white'}`}
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <p className="text-white/60 text-base lg:text-lg leading-relaxed">
            SubSplit reads your billing emails and settles the math with your group — silently, every month.
          </p>

          {/* Feature pills */}
          <div className="flex flex-col gap-2 mt-8">
            {['Gmail integration', 'Auto-detection', 'One-tap payments'].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-white/70 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#4ADE80]/20 flex items-center justify-center">
                  <Check size={12} className="text-[#4ADE80]" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (full width on mobile) */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-[#F8FAF8] px-6 py-12 relative overflow-hidden">
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #4ADE80 1px, transparent 1px)',
            backgroundSize: '20px 20px'
          }}
        />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full max-w-sm mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-[0_4px_40px_rgba(0,0,0,0.06)] border border-[#E2E8F0] p-8">
            <AnimatePresence mode="wait">
              <motion.h1
                key={authMode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="text-2xl font-bold text-[#2D3748] tracking-tight mb-1"
              >
                {authMode === 'signup' ? 'Create your account' : 'Welcome back'}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {authMode === 'signup' ? (
                <motion.p
                  key="signup-toggle"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#718096] text-sm mb-6 bg-[#F0FDF4] rounded-xl p-3 text-center"
                >
                  Already have an account?{' '}
                  <motion.span
                    className="text-[#16a34a] cursor-pointer font-semibold hover:underline transition-all duration-200"
                    onClick={() => setAuthMode('signin')}
                    whileHover={{ color: '#4ADE80' }}
                  >
                    Sign in
                  </motion.span>
                </motion.p>
              ) : (
                <motion.p
                  key="signin-toggle"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#718096] text-sm mb-6 bg-[#F0FDF4] rounded-xl p-3 text-center"
                >
                  Don't have an account?{' '}
                  <motion.span
                    className="text-[#16a34a] cursor-pointer font-semibold hover:underline transition-all duration-200"
                    onClick={() => setAuthMode('signup')}
                    whileHover={{ color: '#4ADE80' }}
                  >
                    Sign up
                  </motion.span>
                </motion.p>
              )}
            </AnimatePresence>

            {/* Google button — EXACT same as landing CTA buttons */}
            <motion.button
              type="button"
              onClick={() => api.auth.googleLogin()}
              whileHover={{ scale: 1.02, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white border-2 border-[#E2E8F0] text-[#2D3748] font-medium hover:bg-gray-50 hover:border-[#4ADE80]/30 shadow-sm transition-colors cursor-pointer btn-shimmer"
            >
              <svg width="20" height="20" viewBox="0 0 48 48">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                />
              </svg>
              Continue with Google
            </motion.button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-4">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 h-px bg-[#E2E8F0] origin-left"
              />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="text-xs text-[#718096]"
              >or</motion.span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 h-px bg-[#E2E8F0] origin-right"
              />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleEmailAuth();
              }}
            >
              {/* Name field (only show when authMode === 'signup') */}
              {authMode === 'signup' && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-[#2D3748] mb-1">
                    Full name
                  </label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] focus:bg-white text-[#2D3748] placeholder-[#718096] focus:outline-none focus:border-[#4ADE80] focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                    />
                  </div>
                </div>
              )}

              {/* Email field */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-[#2D3748] mb-1">
                  Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] focus:bg-white text-[#2D3748] placeholder-[#718096] focus:outline-none focus:border-[#4ADE80] focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-1">
                  <label className="text-sm font-medium text-[#2D3748]">
                    Password
                  </label>
                  {authMode === 'signin' && (
                    <span
                      className="text-xs text-[#4ADE80] cursor-pointer"
                      onClick={() =>
                        toast('Use Google sign-in to reset password', { icon: 'ℹ️' })
                      }
                    >
                      Forgot password?
                    </span>
                  )}
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full pl-10 pr-12 py-3 rounded-xl border border-[#E2E8F0] bg-[#F7F9F7] focus:bg-white text-[#2D3748] placeholder-[#718096] focus:outline-none focus:border-[#4ADE80] focus:shadow-[0_0_0_3px_rgba(74,222,128,0.1)] transition-all duration-200"
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718096] hover:text-[#2D3748] transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </motion.button>
                </div>
              </div>

              {/* Submit button — EXACT same as hero "Sign Up Free" gradient CTA */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4ADE80] via-[#22c55e] to-[#4ADE80] bg-[length:200%_auto] hover:bg-[position:100%_0] text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-[#4ADE80]/25 hover:shadow-[0_8px_30px_rgba(74,222,128,0.4)] transition-all duration-500 disabled:opacity-50 btn-shimmer"
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    Please wait...
                  </>
                ) : authMode === 'signup' ? (
                  <span className="flex items-center gap-1">
                    Create account <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    Sign In <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </span>
                )}
              </motion.button>
            </form>

            {/* Terms (signup only) */}
            {authMode === 'signup' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center text-xs text-[#718096] mt-4"
              >
                By creating an account, you agree to our{' '}
                <span className="text-[#4ADE80] cursor-pointer hover:text-[#22c55e] transition-colors duration-200">Terms</span> and{' '}
                <span className="text-[#4ADE80] cursor-pointer hover:text-[#22c55e] transition-colors duration-200">Privacy Policy</span>.
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
