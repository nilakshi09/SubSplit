import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Users, LogOut, SplitSquareHorizontal, Settings, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { NotificationBell } from '../notifications/NotificationBell';

const navLinks = [
  { label: 'Groups', icon: Users, path: '/groups' },
  { label: 'Subscriptions', icon: CreditCard, path: '/subscriptions' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const userInitial = user?.name?.charAt(0)?.toUpperCase() || '?';

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    // /groups should highlight for /groups and /groups/:id
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ease-in-out ${
      isScrolled
        ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.05)] border-b border-[#E2E8F0]/50'
        : 'bg-white/90 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_1px_20px_rgba(0,0,0,0.05)]'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left: Logo + Nav */}
        <div className="flex items-center">
          {/* Logo */}
          <motion.button
            onClick={() => navigate('/dashboard')}
            whileHover={{ y: -2, scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-[#4ADE80]/10 flex items-center justify-center group-hover:shadow-sm transition-shadow">
                <SplitSquareHorizontal className="w-4 h-4 text-[#4ADE80]" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#4ADE80] rounded-full animate-pulse" />
            </div>
            <span className="text-lg font-bold text-[#2D3748] tracking-tight">
              SubSplit
            </span>
          </motion.button>

          {/* Nav Links */}
          <nav className="flex items-center gap-6 ml-8">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <motion.button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.2 }}
                  className={`relative flex items-center gap-1.5 cursor-pointer py-1 transition-colors duration-200 ${
                    active ? '' : 'nav-link-hover'
                  }`}
                >
                  <link.icon
                    className={`w-4 h-4 transition-colors duration-200 ${
                      active ? 'text-[#2D3748]' : 'text-[#718096]'
                    }`}
                  />
                  <span
                    className={`text-sm transition-colors ${
                      active
                        ? 'text-[#2D3748] font-semibold'
                        : 'text-[#718096] hover:text-[#2D3748]'
                    }`}
                  >
                    {link.label}
                  </span>
                  {/* Active underline indicator */}
                  {active && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-[19px] left-0 right-0 h-[2px] bg-[#4ADE80] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>
        </div>

        {/* Right: Notifications + User + Logout */}
        <div className="flex items-center gap-4">
          <NotificationBell />
          <div className="flex items-center gap-2.5">
            {user?.avatarUrl ? (
              <motion.img
                src={user.avatarUrl}
                alt={user.name}
                whileHover={{ scale: 1.05 }}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-[#E2E8F0] hover:ring-[#4ADE80]/30 hover:shadow-md transition-all duration-200"
              />
            ) : (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-8 h-8 rounded-full bg-[#4ADE80]/20 flex items-center justify-center text-[#16a34a] text-sm font-semibold hover:ring-2 hover:ring-[#4ADE80]/30 hover:shadow-md transition-all duration-200"
              >
                {userInitial}
              </motion.div>
            )}
            <span className="text-sm text-[#718096] font-medium hidden sm:block">
              {user?.name}
            </span>
          </div>
          <motion.button
            onClick={logout}
            whileHover={{ x: 3 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1.5 text-[#718096] hover:text-red-500 text-sm transition-colors duration-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
