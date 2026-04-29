import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'from-neon-cyan to-neon-lime shadow-neon-glow hover:shadow-[0_0_40px_rgba(0,212,255,1)]',
  danger: 'from-neon-magenta to-neon-pink shadow-mag-glow hover:shadow-[0_0_40px_rgba(255,0,255,1)]',
  secondary: 'bg-chrome/50 border-chrome/50 text-neon-cyan hover:bg-chrome hover:shadow-neon-glow',
};

export default function NeonButton({ variant = 'primary', children, className, ...props }) {
  return (
    <motion.button
      className={cn(
        'neon-button relative overflow-hidden font-cyber uppercase tracking-widest text-sm',
        variants[variant],
        className
      )}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <div className="hud-bar absolute inset-0" />
    </motion.button>
  );
}

