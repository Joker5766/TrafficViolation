import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlowingInput from '../ui/GlowingInput';
import NeonButton from '../ui/NeonButton';
import { Zap, Car, Speed, MapPin, Siren } from 'lucide-react';
import { useApi } from '../../context/ApiContext';

const SPEED_LIMITS = [
  { max: 80, fine: 0 },
  { max: 100, fine: 1000 },
  { max: 120, fine: 2000 },
  { max: Infinity, fine: 5000 }
];

export default function HoloCheckForm({ onSubmit, editing = false, initialData = {} }) {
  const [form, setForm] = useState({
    vehicleId: initialData.vehicleId || '',
    speed: initialData.speed || '',
    zone: initialData.zone || '',
    isEmergency: initialData.isEmergency || false,
    ...initialData
  });
  const [calculatedFine, setCalculatedFine] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const { apiFetch } = useApi();

  const calculateFine = (speed, isEmergency) => {
    if (isEmergency) return 0;
    const limit = SPEED_LIMITS.find(l => speed <= l.max);
    return limit?.fine || 5000;
  };

  const handleInputChange = (field, value) => {
    const newForm = { ...form, [field]: value };
    setForm(newForm);
    
    if (field === 'speed' || field === 'isEmergency') {
      const speedNum = parseFloat(value);
      setCalculatedFine(isNaN(speedNum) ? 0 : calculateFine(speedNum, newForm.isEmergency));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await onSubmit(form);
      setFeedback({ type: 'success', message: editing ? 'RECORD SYNced' : 'CHECK COMPLETE' });
      if (!editing) setForm({ vehicleId: '', speed: '', zone: '', isEmergency: false });
    } catch (error) {
      setFeedback({ type: 'error', message: error.message || 'TRANSMISSION FAILED' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Header */}
      <div className="cyber-panel p-8 text-center">
        <Zap className="mx-auto mb-4 h-16 w-16 text-neon-lime shadow-lime-glow animate-pulse" />
        <h2 className="glitch-text text-3xl font-cyber uppercase tracking-widest text-white" data-text="VEHICLE SCANNER">
          VEHICLE SCANNER
        </h2>
        <p className="mt-2 text-neon-cyan/60 font-hud">
          {editing ? 'EDIT GRID RECORD' : 'TRAFFIC VIOLATION CHECK'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlowingInput
          label="VEHICLE ID"
          icon={Car}
          value={form.vehicleId}
          onChange={(e) => handleInputChange('vehicleId', e.target.value.toUpperCase())}
          placeholder="MH12AB1234"
          error={form.vehicleId ? null : 'REQUIRED'}
        />
        <GlowingInput
          label="SPEED (km/h)"
          icon={Speed}
          type="number"
          min="0"
          value={form.speed}
          onChange={(e) => handleInputChange('speed', e.target.value)}
          placeholder="120"
          error={form.speed && (parseFloat(form.speed) <= 0) ? 'INVALID SPEED' : null}
        />
        <GlowingInput
          label="ZONE"
          icon={MapPin}
          value={form.zone}
          onChange={(e) => handleInputChange('zone', e.target.value)}
          placeholder="PUNE CENTRAL"
          error={form.zone ? null : 'REQUIRED'}
        />
        <div>
          <label className="block text-xs font-cyber uppercase tracking-widest text-neon-cyan/70 mb-2">
            EMERGENCY VEHICLE
          </label>
          <button
            type="button"
            className="neon-button w-full !text-cyber-black flex items-center justify-between shadow-neon-glow hover:shadow-lime-glow"
            onClick={() => handleInputChange('isEmergency', !form.isEmergency)}
          >
            <Siren className={`h-5 w-5 transition-all ${form.isEmergency ? 'text-neon-lime scale-110' : 'text-chrome/50'}`} />
            <span>{form.isEmergency ? 'ACTIVE' : 'DISABLED'}</span>
            <div className={`h-6 w-12 rounded-full bg-chrome/30 p-1 transition-all ${form.isEmergency ? 'bg-neon-lime' : 'bg-cyber-black'}`}>
              <motion.div 
                className="h-4 w-4 rounded-full bg-white shadow-lg"
                animate={{ x: form.isEmergency ? 26 : 0 }}
                transition={{ type: 'spring', damping: 20 }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Live Fine Calculator */}
      <motion.div 
        className="cyber-panel p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-cyber uppercase tracking-widest text-neon-cyan">CALCULATED FINE</h4>
          <div className="flex items-center gap-2 text-2xl font-bold">
            <span className={`text-3xl ${form.isEmergency ? 'text-neon-lime' : calculatedFine > 0 ? 'text-neon-magenta' : 'text-neon-cyan'}`}>
              Rs. {calculatedFine.toLocaleString()}
            </span>
            {form.isEmergency && <Siren className="h-6 w-6 text-neon-lime animate-pulse" />}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {SPEED_LIMITS.map(({ max, fine }, i) => (
            <div key={i} className="text-center p-3 rounded-xl border border-chrome/30 bg-cyber-black/30 group hover:border-neon-cyan/50 hover:shadow-neon-glow">
              <p className="text-xs uppercase tracking-wider text-neon-cyan/50 font-hud">UP TO</p>
              <p className="text-lg font-cyber font-bold text-white">{max === Infinity ? '120+' : `${max}`} km/h</p>
              <p className="text-sm font-bold text-neon-magenta mt-1">Rs. {fine.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <NeonButton 
          type="submit" 
          variant={isSubmitting ? 'secondary' : 'primary'}
          className="flex-1"
          disabled={isSubmitting || !form.vehicleId || !form.zone || !form.speed}
        >
          {isSubmitting ? (
            <>
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              TRANSMIT...
            </>
          ) : editing ? (
            'UPDATE GRID'
          ) : (
            'SCAN VEHICLE'
          )}
        </NeonButton>
        {editing && (
          <NeonButton type="button" variant="secondary" className="flex-1" onClick={() => setForm({})}>
            RESET
          </NeonButton>
        )}
      </div>

      {/* Feedback */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={cn(
              'cyber-panel p-4 text-center font-hud',
              feedback.type === 'success' ? 'border-neon-lime shadow-lime-glow bg-neon-lime/10' : 
              'border-neon-magenta shadow-mag-glow bg-neon-magenta/10'
            )}
          >
            {feedback.message}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
}

