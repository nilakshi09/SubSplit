import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Users, LogOut, SplitSquareHorizontal, Settings, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { NotificationBell } from '../notifications/NotificationBell';

const navLinks = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Groups', icon: Users, path: '/groups' },
  { label: 'Subscriptions', icon: CreditCard, path: '/subscriptions' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  const userInitial = user?.name?.charAt(0)?.toUpperCase() || '?';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // /groups should highlight for /groups and /groups/:id
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? 'border-[#E2E8F0] bg-white/85 shadow-[0_4px_24px_-12px_rgba(16,24,40,0.15)]'
          : 'border-[#E2E8F0]/70 bg-white/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        {/* Left: Logo + Nav */}
        <div className="flex min-w-0 items-center gap-8">
          <button onClick={() => navigate('/dashboard')} className="group flex flex-shrink-0 items-center gap-2.5">
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4ADE80] to-[#22c55e] shadow-md shadow-[#4ADE80]/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <SplitSquareHorizontal className="h-[18px] w-[18px] text-white" />
              </div>
              <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#4ADE80]" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[#2D3748]">SubSplit</span>
          </button>

          {/* Nav Links (desktop — mobile uses the bottom nav) */}
          <nav className="hidden items-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F7F9F7]/80 p-1 md:flex">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  className={`relative flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors duration-200 ${
                    active ? 'font-semibold text-[#2D3748]' : 'font-medium text-[#718096] hover:bg-white/70 hover:text-[#2D3748]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-lg bg-white shadow-[0_1px_3px_rgba(16,24,40,0.10)] ring-1 ring-[#E2E8F0]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <link.icon className={`relative h-4 w-4 ${active ? 'text-[#16a34a]' : ''}`} />
                  <span className="relative">{link.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right: Notifications + User + Logout */}
        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
          <NotificationBell />
          <button
            onClick={() => navigate('/settings')}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-1 transition-colors hover:bg-[#F7F9F7] sm:pr-3"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4ADE80] to-[#16a34a] text-sm font-semibold text-white shadow-sm">
                {userInitial}
              </div>
            )}
            <span className="hidden max-w-[140px] truncate text-sm font-medium text-[#2D3748] sm:block">
              {user?.name}
            </span>
          </button>
          <button
            onClick={logout}
            title="Logout"
            className="group flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-[#718096] transition-colors hover:bg-red-50 hover:text-red-500"
          >
            <LogOut className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            <span className="hidden lg:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
