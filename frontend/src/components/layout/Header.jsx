import { Bell, Search, User } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="cyber-panel sticky top-0 z-30 flex h-20 items-center justify-between px-8 shadow-cyber">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-cyan/70 h-4 w-4" />
        <input
          type="text"
          placeholder="SCAN TERMINAL..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="neon-input pl-10 pr-4 bg-cyber-black/80 placeholder-neon-cyan/50"
        />
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-neon-lime transition-all hover:scale-110 hover:shadow-lime-glow">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-5 w-5 animate-neon-pulse rounded-full bg-neon-magenta shadow-mag-glow" />
        </button>
        <div className="h-8 w-px bg-chrome/30" />
        <div className="flex items-center gap-2 rounded-xl bg-cyber-black/50 px-3 py-1.5 text-sm font-hud text-neon-cyan">
          <div className="h-7 w-7 rounded-full bg-gradient-to-r from-neon-cyan to-neon-lime" />
          <span>ADMIN|NODE</span>
        </div>
      </div>
    </header>
  );
}

