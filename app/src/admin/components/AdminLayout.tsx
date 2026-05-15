import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import {
  LayoutDashboard, CalendarDays, Images, Settings, Users,
  MessageSquare, LogOut, Menu, X, Globe, Radio
} from 'lucide-react';
import { useState, type ReactNode, useEffect } from 'react';

interface AdminLayoutProps {
  children: ReactNode;
  pendingCount?: number;
}

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/admin/events', label: 'Events', icon: CalendarDays },
  { to: '/admin/gallery', label: 'Gallery', icon: Images },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquare, badge: true },
  { to: '/admin/content', label: 'Site Content', icon: Settings },
  { to: '/admin/users', label: 'Team', icon: Users },
];

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const update = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      setCurrentDate(new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
    };
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  if (!user) {
    return <>{children}</>;
  }

  const currentPage = navItems.find((n) =>
    n.exact ? location.pathname === n.to : location.pathname.startsWith(n.to)
  );

  return (
    <div className="min-h-[100dvh] bg-[#050505] text-[#F5F5F0] flex" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-[260px] flex flex-col transform transition-transform duration-300 ease-out lg:transform-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(18,8,8,0.98) 0%, rgba(10,4,4,0.99) 100%)',
          borderRight: '1px solid rgba(210,31,31,0.08)',
          boxShadow: '4px 0 40px rgba(0,0,0,0.6)',
        }}
      >
        {/* Logo */}
        <div className="h-[72px] flex items-center px-5 flex-shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <Link to="/admin" className="flex items-center gap-3 group" onClick={() => setSidebarOpen(false)}>
            <div className="relative flex-shrink-0">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #D21F1F, #8B0000)',
                  boxShadow: '0 0 16px rgba(210,31,31,0.4)',
                }}
              >
                <Radio size={16} className="text-white" />
              </div>
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: '0 0 24px rgba(210,31,31,0.6)' }}
              />
            </div>
            <div>
              <span
                className="block text-[13px] font-semibold tracking-wide leading-tight"
                style={{ color: '#F5F5F0', fontFamily: "'Cinzel', serif" }}
              >
                RNB Admin
              </span>
              <span className="block text-[10px] tracking-widest uppercase" style={{ color: 'rgba(210,31,31,0.7)' }}>
                Control Panel
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            style={{ color: 'rgba(245,245,240,0.4)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 overflow-y-auto space-y-0.5">
          <p className="px-3 pt-3 pb-2 text-[10px] uppercase tracking-[0.2em]" style={{ color: 'rgba(245,245,240,0.2)' }}>
            Navigation
          </p>
          {navItems.map((item) => {
            const active = item.exact
              ? location.pathname === item.to
              : location.pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className="group relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200"
                style={{
                  background: active ? 'rgba(210,31,31,0.12)' : 'transparent',
                  color: active ? '#D21F1F' : 'rgba(245,245,240,0.45)',
                }}
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                  if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.85)';
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent';
                  if (!active) (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.45)';
                }}
              >
                {/* Active left bar */}
                {active && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
                    style={{ background: '#D21F1F', boxShadow: '0 0 8px rgba(210,31,31,0.8)' }}
                  />
                )}

                <div
                  className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{
                    background: active ? 'rgba(210,31,31,0.2)' : 'rgba(255,255,255,0.04)',
                    boxShadow: active ? '0 0 12px rgba(210,31,31,0.25)' : 'none',
                  }}
                >
                  <Icon size={15} />
                </div>

                <span className="text-[13px] font-medium flex-1">{item.label}</span>

                {active && (
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#D21F1F', boxShadow: '0 0 6px rgba(210,31,31,0.8)' }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-3 flex-shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <div
            className="flex items-center gap-3 p-3 rounded-xl mb-2"
            style={{ background: 'rgba(255,255,255,0.025)' }}
          >
            <div
              className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold uppercase"
              style={{
                background: 'linear-gradient(135deg, rgba(210,31,31,0.3), rgba(139,0,0,0.3))',
                border: '1px solid rgba(210,31,31,0.3)',
                color: '#D21F1F',
              }}
            >
              {user.username[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium truncate" style={{ color: '#F5F5F0' }}>{user.username}</p>
              <p className="text-[10px] capitalize" style={{ color: 'rgba(245,245,240,0.3)' }}>{user.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl text-[13px] transition-all duration-200"
            style={{ color: 'rgba(245,245,240,0.35)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = '#D21F1F';
              (e.currentTarget as HTMLElement).style.background = 'rgba(210,31,31,0.07)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.35)';
              (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header
          className="h-[72px] flex items-center justify-between px-5 lg:px-8 flex-shrink-0"
          style={{
            borderBottom: '1px solid rgba(255,255,255,0.04)',
            background: 'rgba(5,5,5,0.95)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-1 rounded-lg transition-colors"
              style={{ color: 'rgba(245,245,240,0.5)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#F5F5F0';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.5)';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <Menu size={20} />
            </button>

            <div className="hidden sm:block">
              <div className="flex items-center gap-2.5">
                <h1
                  className="text-[15px] font-semibold"
                  style={{ color: '#F5F5F0', fontFamily: "'Cinzel', serif" }}
                >
                  {currentPage?.label || 'Admin'}
                </h1>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium"
                  style={{
                    background: 'rgba(210,31,31,0.08)',
                    color: 'rgba(210,31,31,0.8)',
                    border: '1px solid rgba(210,31,31,0.15)',
                  }}
                >
                  <div
                    className="w-1 h-1 rounded-full"
                    style={{ background: '#D21F1F', boxShadow: '0 0 4px rgba(210,31,31,0.8)' }}
                  />
                  LIVE
                </div>
              </div>
              <p className="text-[11px] mt-0.5" style={{ color: 'rgba(245,245,240,0.3)' }}>
                {currentTime} · {currentDate}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-medium transition-all duration-200"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                color: 'rgba(245,245,240,0.55)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#F5F5F0';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'rgba(245,245,240,0.55)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
              }}
            >
              <Globe size={13} />
              View Site
            </a>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-5 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>

      <style>{`
        @keyframes admin-fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        main > * {
          animation: admin-fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
