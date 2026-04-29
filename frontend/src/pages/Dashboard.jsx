import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, MapPin, Activity, Wifi } from 'lucide-react';
import NeonMetricCard from '../components/ui/NeonMetricCard';
import StatusHUD from '../components/ui/StatusHUD';
import CyberZoneChart from '../components/charts/CyberZoneChart';
import { useApi } from '../context/ApiContext';
import { usePolling } from '../hooks/usePolling';
import { formatCurrency } from '../utils/formatters';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalViolations: 0,
    totalFineCollected: 0,
    violationsPerZone: {}
  });
  const [isLoading, setIsLoading] = useState(true);
  const { apiFetch, status, updateStatus } = useApi();
  usePolling();

  useEffect(() => {
    loadDashboard();
  }, []);

  const zoneEntries = useMemo(() => 
    Object.entries(stats.violationsPerZone || {}).sort((a, b) => b[1] - a[1]), 
    [stats.violationsPerZone]
  );

  const loadDashboard = async () => {
    setIsLoading(true);
    updateStatus({ mode: 'waking', note: 'Initializing neural net...' });
    
    try {
      const statsData = await apiFetch('/traffic/stats');
      setStats(statsData);
      updateStatus({ mode: 'live', note: 'Neural grid online' });
    } catch (error) {
      updateStatus({ mode: 'sleeping', note: 'Grid offline - retrying...' });
    } finally {
      setIsLoading(false);
    }
  };

  const topZone = zoneEntries[0]?.[0] || 'No data';

  return (
    <motion.div 
      className="min-h-screen p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Status HUD */}
        <StatusHUD className="mb-12" />

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <NeonMetricCard
            icon={AlertTriangle}
            label="TOTAL VIOLATIONS"
            value={stats.totalViolations}
            footnote="Grid violations logged"
            loading={isLoading}
            glowColor="neon-magenta"
          />
          <NeonMetricCard
            icon={TrendingUp}
            label="FINE COLLECTED"
            value={formatCurrency(stats.totalFineCollected)}
            footnote="Total fines processed"
            loading={isLoading}
            glowColor="neon-lime"
          />
          <NeonMetricCard
            icon={MapPin}
            label="HOT ZONE"
            value={topZone}
            footnote="Highest violation area"
            loading={isLoading}
            glowColor="neon-cyan"
          />
        </div>

        {/* Zone Chart */}
        {zoneEntries.length > 0 && (
          <CyberZoneChart 
            entries={zoneEntries} 
            className="mb-12"
          />
        )}
      </div>
    </motion.div>
  );
}

