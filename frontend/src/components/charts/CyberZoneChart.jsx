import {
  BarChart,
  Bar,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { motion } from 'framer-motion';

const neonColors = ['#00d4ff', '#ff00ff', '#00ff88', '#ff0080', '#39ff14', '#7dd3ff'];

export default function CyberZoneChart({ entries, className = '' }) {
  const chartData = entries.slice(0, 6).map(([zone, count], i) => ({
    zone,
    shortZone: zone.slice(0, 12) + (zone.length > 12 ? '...' : ''),
    violations: count,
    fill: neonColors[i % neonColors.length]
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const data = payload[0].payload;
    return (
      <div className="cyber-panel rounded-2xl p-4 shadow-mag-glow bg-cyber-black/95 border-neon-magenta/50">
        <h4 className="font-cyber text-neon-cyan uppercase tracking-wider">{data.zone}</h4>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-neon-lime">{data.violations}</span>
          <span className="text-neon-cyan/60 font-hud text-sm">VIOLATIONS</span>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      className={`cyber-panel overflow-hidden p-8 ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h3 className="glitch-text text-xl font-cyber uppercase tracking-widest text-neon-cyan" data-text="ZONE MATRIX">
            ZONE MATRIX
          </h3>
          <p className="mt-1 text-sm font-hud text-neon-cyan/60">TOP VIOLATION HOTSPOTS</p>
        </div>
        <span className="rounded-xl bg-neon-magenta/20 px-4 py-2 text-xs font-cyber uppercase tracking-wider text-neon-magenta border border-neon-magenta/30">
          LIVE SYNC
        </span>
      </div>

      {/* Chart */}
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="neonGlow" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#00ff88" stopOpacity={0.4}/>
              </linearGradient>
            </defs>
            <CartesianGrid 
              vertical={false}
              stroke="rgba(0,212,255,0.1)" 
              strokeDasharray="4 4"
            />
            <XAxis 
              dataKey="shortZone" 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Rajdhani' }}
            />
            <YAxis 
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'Rajdhani' }}
              tickMargin={20}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,212,255,0.1)' }} />
            <Bar 
              dataKey="violations" 
              radius={[8, 8, 0, 0]}
              barSize={32}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-8 grid grid-cols-3 gap-4 md:grid-cols-6">
        {chartData.map(({ zone, violations }, i) => (
          <div key={zone} className="group flex items-center gap-3 p-3 rounded-xl bg-cyber-black/50 border border-chrome/30 hover:border-neon-cyan/50 hover:shadow-neon-glow transition-all">
            <div 
              className="h-4 w-4 rounded-full shadow-lg"
              style={{ backgroundColor: neonColors[i % neonColors.length] }}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-hud uppercase text-neon-cyan/80 group-hover:text-neon-cyan">
                {zone}
              </p>
            </div>
            <span className="font-cyber font-bold text-neon-lime text-sm">{violations}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

