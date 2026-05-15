import { Link, useLocation } from 'react-router-dom';
import { Home, Info, CalendarDays, Images, Mail } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/events', label: 'Events', icon: CalendarDays },
  { to: '/gallery', label: 'Gallery', icon: Images },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export default function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-true-black/95 backdrop-blur-xl border-t border-pure-white/10 lg:hidden">
      <div className="flex items-center justify-around h-16 max-w-[1400px] mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-0.5 w-full h-full transition-colors duration-200 ${
                isActive ? 'text-blood-red' : 'text-pure-white/60 hover:text-pure-white'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-caption tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
