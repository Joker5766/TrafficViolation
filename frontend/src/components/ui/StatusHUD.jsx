import { Wifi, Zap, Activity, Moon } from 'lucide-react';
import { useApi } from '../../context/ApiContext';
import { motion } from 'framer-motion';

const statusConfig = {
  checking: { icon: Wifi, color: 'neon-cyan', label: 'SCANNING GRID' },
  waking: { icon: Zap, color: 'neon-lime', label: 'WAKE SEQ INIT' },
  live: { icon: Activity, color: 'neon-lime', label: 'ONLINE' },
  sleeping: { icon: Moon, color: 'neon-magenta', label: 'OFFGRID' },
};

export default function StatusHUD({ className = '' }) {
  const { status } = useApi();
  const config = statusConfig[status.mode] || statusConfig.checking;
  const Icon = config.icon;

  return (
    <motion.div
      className={`cyber-card relative overflow-hidden p-6 ${className}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4, boxShadow: `0 25px 80px ${config.color.replace('neon-', '')}40` }}
    >
      {/* Neon border glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-lime p-[2px] opacity-75" />
      <div className="relative z-10 flex items-start gap-4">
        <div className={`h-16 w-16 rounded-2xl bg-cyber-black/50 p-4 shadow-neon-glow ${config.color === 'neon-lime' ? 'shadow-lime-glow' : 'shadow-mag-glow'}`}>
          <Icon className="h-8 w-8 text-white animate-pulse" />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <p className="text-xs font-cyber uppercase tracking-widest text-neon-cyan/70">NETWORK STATUS</p>
          <h3 className="glitch-text text-2xl font-cyber tracking-widest text-white" data-text={config.label}>
            {config.label}
          </h3>
          <p className="text-sm font-hud text-neon-cyan/80 leading-relaxed">{status.note}</p>
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-chrome/50">
        <div 
          className={`h-full animate-neon-pulse bg-gradient-to-r from-neon-cyan to-neon-lime`}
          style={{ animationDuration: '1.5s' }}
        />
      </div>
    </motion.div>
  );
}

