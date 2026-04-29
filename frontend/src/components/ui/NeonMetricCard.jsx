import { motion } from 'framer-motion';
import { cn } from '../../utils/cn'; // Will create later

export default function NeonMetricCard({ icon: Icon, label, value, footnote, loading = false, glowColor = 'neon-cyan' }) {
  return (
    <motion.div 
      className={cn(
        'cyber-card relative h-[200px] p-8 text-center',
        glowColor.includes('lime') && 'shadow-lime-glow hover:shadow-[0_0_50px_rgba(0,255,136,0.8)]',
        glowColor.includes('cyan') && 'shadow-neon-glow hover:shadow-[0_0_50px_rgba(0,212,255,0.8)]'
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {/* Icon */}
      <div className={`mx-auto mb-6 h-20 w-20 rounded-2xl bg-gradient-to-br ${glowColor} p-5 shadow-[0_0_30px_currentColor]`}>
        <Icon className="h-12 w-12 text-cyber-black mx-auto" />
      </div>

      {/* Value */}
      <div className="space-y-2">
        {loading ? (
          <div className="h-12 w-32 animate-pulse rounded-xl bg-chrome/30 mx-auto" />
        ) : (
          <motion.div 
            className="glitch-text text-3xl font-cyber tracking-widest text-white"
            data-text={String(value)}
            whileInView={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {value}
          </motion.div>
        )}
        
        <p className="text-xs font-hud uppercase tracking-widest text-neon-cyan/60">{label}</p>
        <p className="text-sm font-hud text-neon-cyan/50 leading-relaxed">{footnote}</p>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0">
        <div className="absolute -top-4 -right-4 h-8 w-8 animate-ping rounded-full bg-neon-magenta opacity-30" />
        <div className="absolute -bottom-4 -left-4 h-6 w-6 animate-ping rounded-full bg-neon-lime opacity-20 delay-100" />
      </div>
    </motion.div>
  );
}

