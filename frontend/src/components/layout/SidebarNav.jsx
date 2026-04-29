import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Table, 
  Zap, 
  BarChart3, 
  MapPin
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/records', icon: Table, label: 'Records' },
  { to: '/check', icon: Zap, label: 'Vehicle Check' },
  { to: '/stats', icon: BarChart3, label: 'Statistics' },
  { to: '/map', icon: MapPin, label: 'Zone Map' },
];

export default function SidebarNav() {
  const { toggleTheme, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useTheme();

  return (
    <>
      {/* Mobile menu button - now handled in Header */}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 lg:w-72 bg-white/3 backdrop-blur-xl shadow-2xl shadow-black/50 border-r border-white/10 transition-transform duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 lg:static lg:shadow-card`}>
        
        {/* Logo */}
        <div className="flex h-20 items-center px-6 border-b border-white/10">
          <div className="text-xl lg:text-2xl font-semibold tracking-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            TrafficSpring
          </div>
        </div>

        {/* Nav Links */}
        <nav className="mt-8 px-4 lg:px-6 space-y-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => [
                "nav-link group flex items-center rounded-xl h-14 px-4 font-medium transition-all duration-200",
                isActive ? "nav-link-active shadow-md" : "hover:shadow-sm"
              ].join(' ')}
              onClick={closeMobileMenu}
            >
              <Icon className="h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-white transition-colors" />
              <span className="ml-4 truncate text-sm">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 left-6 right-6">
          <button
            onClick={toggleTheme}
            className="w-full btn-secondary text-xs uppercase tracking-wide"
          >
            Toggle Light Mode
          </button>
        </div>

        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </aside>

      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}
    </>
  );
}

