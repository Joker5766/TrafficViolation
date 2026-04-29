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
  const { toggleTheme } = useTheme();

  return (
    <aside className="fixed left-0 top-0 z-40 h-full w-64 bg-cyber-black/95 border-r-2 border-chrome/30 backdrop-blur-xl shadow-neon-glow">
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-chrome/20 px-6">
        <div className="glitch-text text-2xl font-cyber tracking-widest text-neon-cyan" data-text="CYBER|SPRING">
          CYBER|SPRING
        </div>
      </div>

      {/* Nav Links */}
      <nav className="mt-8 px-4">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `
              cyber-panel mb-3 flex h-14 items-center px-4 text-neon-cyan transition-all hover:scale-[1.02] hover:shadow-mag-glow
              ${isActive ? 'shadow-lime-glow bg-neon-lime/10 border-neon-lime/50' : 'border-chrome/30 hover:border-neon-cyan/50'}
            `}
          >
            <Icon className="h-5 w-5" />
            <span className="ml-4 font-hud font-semibold tracking-wide">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Controls */}
      <div className="absolute bottom-6 left-0 right-0 px-4">
        <button
          onClick={toggleTheme}
          className="neon-button w-full !text-neon-magenta shadow-mag-glow hover:shadow-[0_0_40px_rgba(255,0,255,1)]"
        >
          TOGGLE MATRIX
        </button>
      </div>

      {/* HUD bar */}
      <div className="hud-bar bottom-0" />
    </aside>
  );
}

