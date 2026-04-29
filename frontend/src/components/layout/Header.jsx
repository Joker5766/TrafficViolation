import { Bell, Search, User, Menu } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const { toggleMobileMenu } = useTheme();

  return (
    <header className="glass-panel sticky top-0 z-30 flex h-16 lg:h-20 items-center justify-between px-4 lg:px-8 shadow-card border-b border-white/10">
      {/* Left: Logo/Search */}
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
          onClick={toggleMobileMenu}
        >
          <Menu className="h-5 w-5 text-gray-300" />
        </button>
        
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 lg:gap-4">
        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-all group">
          <Bell className="h-4 w-4 lg:h-5 lg:w-5 text-gray-400 group-hover:text-white" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white shadow-lg" style={{fontSize: '8px'}}>3</span>
        </button>
        
        <div className="hidden lg:block w-px h-6 bg-white/20" />
        
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 ring-2 ring-white/20" />
          <span className="text-xs font-medium text-gray-300 hidden lg:block truncate max-w-24">ADMIN CONTROL</span>
        </div>
      </div>
    </header>
  );
}

