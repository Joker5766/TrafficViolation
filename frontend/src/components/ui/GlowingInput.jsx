import { motion, AnimatePresence } from 'framer-motion';
import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const GlowingInput = forwardRef(({ label, icon: Icon, error, className, ...props }, ref) => {
  return (
    <div className={cn('space-y-2', className)}>
      <label className="block text-xs font-cyber uppercase tracking-widest text-neon-cyan/70">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-cyan/50 h-4 w-4" />
        )}
        <input
          ref={ref}
          className={cn(
            'neon-input w-full pl-12 pr-4 font-hud tracking-wide placeholder:text-neon-cyan/40',
            error ? 'border-neon-magenta/70 shadow-mag-glow bg-cyber-black/70' : 'border-neon-cyan/30'
          )}
          {...props}
        />
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute -bottom-6 left-0 text-xs font-hud text-neon-magenta"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

GlowingInput.displayName = 'GlowingInput';

export default GlowingInput;

