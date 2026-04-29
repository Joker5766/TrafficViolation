import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, RefreshCw } from 'lucide-react';
import NeonButton from '../ui/NeonButton';
import GlowingInput from '../ui/GlowingInput';
import { useApi } from '../../context/ApiContext';

export default function FilterMatrix({ filters, onFiltersChange, onClear }) {
  const [localFilters, setLocalFilters] = useState(filters);
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = async () => {
    setIsApplying(true);
    try {
      await onFiltersChange(localFilters);
    } finally {
      setIsApplying(false);
    }
  };

  const statusOptions = [
    { value: '', label: 'ALL RECORDS' },
    { value: 'VIOLATION', label: 'VIOLATION' },
    { value: 'EMERGENCY_EXEMPT', label: 'EMERGENCY' },
    { value: 'WITHIN_LIMIT', label: 'COMPLIANT' },
  ];

  return (
    <motion.div 
      className="cyber-panel p-8"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
    >
      <div className="flex items-center gap-4 mb-8">
        <Filter className="h-8 w-8 text-neon-cyan shadow-neon-glow" />
        <h3 className="glitch-text text-2xl font-cyber uppercase tracking-widest text-neon-cyan" data-text="FILTER MATRIX">
          FILTER MATRIX
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <GlowingInput
          label="ZONE"
          placeholder="PUNE CENTRAL"
          value={localFilters.zone || ''}
          onChange={(e) => setLocalFilters({ ...localFilters, zone: e.target.value })}
        />
        <div>
          <label className="block text-xs font-cyber uppercase tracking-widest text-neon-cyan/70 mb-2">
            STATUS
          </label>
          <select
            className="neon-input w-full font-hud tracking-wide bg-cyber-black/80"
            value={localFilters.status || ''}
            onChange={(e) => setLocalFilters({ ...localFilters, status: e.target.value })}
          >
            {statusOptions.map(opt => (
              <option key={opt.value} value={opt.value} className="font-hud bg-cyber-black text-neon-cyan">
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <GlowingInput
          label="MIN SPEED"
          type="number"
          placeholder="90"
          value={localFilters.minSpeed || ''}
          onChange={(e) => setLocalFilters({ ...localFilters, minSpeed: e.target.value })}
        />
        <GlowingInput
          label="MAX SPEED"
          type="number"
          placeholder="150"
          value={localFilters.maxSpeed || ''}
          onChange={(e) => setLocalFilters({ ...localFilters, maxSpeed: e.target.value })}
        />
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 pt-2">
        <NeonButton 
          type="button" 
          className="flex-1"
          onClick={handleApply}
          disabled={isApplying}
        >
          {isApplying ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin mr-2" />
              SYNC FILTERS
            </>
          ) : (
            'APPLY MATRIX'
          )}
        </NeonButton>
        <NeonButton 
          type="button" 
          variant="secondary"
          className="flex-1"
          onClick={onClear}
        >
          PURGE FILTERS
        </NeonButton>
      </div>

      {/* Active filters display */}
      <AnimatePresence>
        {Object.values(localFilters).some(v => v) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {Object.entries(localFilters).map(([key, value]) => value && (
              <motion.div
                key={`${key}-${value}`}
                className="rounded-xl bg-neon-magenta/20 border border-neon-magenta/40 px-3 py-1.5 text-xs font-cyber uppercase tracking-wider text-neon-magenta shadow-mag-glow hover:shadow-none transition-all"
                whileHover={{ scale: 0.98 }}
              >
                {key.toUpperCase()}: {value}
                <button 
                  className="ml-2 text-neon-magenta/70 hover:text-white"
                  onClick={() => setLocalFilters(prev => ({ ...prev, [key]: '' }))}
                >
                  ×
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

