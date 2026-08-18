import React from 'react';
import { Zone } from '../types/heatwave';
import {
  Thermometer,
  ShieldAlert,
  AlertTriangle,
  Users,
  Wind,
  Navigation,
  Activity,
  Zap,
  Ambulance,
  Droplets,
  Clock,
  ChevronRight
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';

interface ZoneDetailPanelProps {
  selectedZone: Zone;
  tempUnit: 'C' | 'F';
}

export const ZoneDetailPanel: React.FC<ZoneDetailPanelProps> = ({ selectedZone, tempUnit }) => {
  const formatTemp = (tempC: number) => {
    if (tempUnit === 'F') {
      return ((tempC * 9) / 5 + 32).toFixed(1) + '°F';
    }
    return tempC.toFixed(1) + '°C';
  };

  const getSeverityBadgeClass = (level: string) => {
    switch (level) {
      case 'Critical': return 'bg-rose-950/80 text-rose-300 border-rose-600/50 glow-red';
      case 'Severe': return 'bg-orange-950/80 text-orange-300 border-orange-600/50 glow-amber';
      case 'High': return 'bg-amber-950/80 text-amber-300 border-amber-600/50';
      default: return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50';
    }
  };

  const getDangerBadgeClass = (level: string) => {
    switch (level) {
      case 'Extreme Danger': return 'bg-fuchsia-950/80 text-fuchsia-300 border-fuchsia-600/50 glow-magenta';
      case 'Danger': return 'bg-rose-950/80 text-rose-300 border-rose-600/50 glow-red';
      case 'Warning': return 'bg-amber-950/80 text-amber-300 border-amber-600/50';
      default: return 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-2xl flex flex-col gap-5">
      
      {/* Zone Title & Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-xs font-mono-code font-bold bg-slate-800 text-cyan-300 rounded border border-slate-700">
              {selectedZone.code}
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">{selectedZone.name}</h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Zone Population: <strong className="text-slate-200">{selectedZone.populationAtRisk.toLocaleString()} residents</strong>
          </p>
        </div>

        {/* Dual Badges: Severity & Danger */}
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 text-xs font-mono-code font-extrabold uppercase rounded-lg border flex items-center gap-1.5 ${getSeverityBadgeClass(selectedZone.heatSeverity)}`}>
            <Thermometer className="w-3.5 h-3.5" />
            Severity: {selectedZone.heatSeverity} ({selectedZone.heatSeverityScore}%)
          </span>

          <span className={`px-2.5 py-1 text-xs font-mono-code font-extrabold uppercase rounded-lg border flex items-center gap-1.5 ${getDangerBadgeClass(selectedZone.heatDanger)}`}>
            <AlertTriangle className="w-3.5 h-3.5" />
            Danger Index: {selectedZone.heatDangerIndex} / 100
          </span>
        </div>
      </div>

      {/* Grid of 7 Specific Required Dashboard Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
        
        {/* Metric 1: Temperature */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Temperature</span>
            <Thermometer className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="mt-1">
            <div className="text-xl font-extrabold text-amber-400 font-mono-code">
              {formatTemp(selectedZone.temperature)}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              Air: {formatTemp(selectedZone.airTemperature)} | Feels: {formatTemp(selectedZone.feelsLike)}
            </div>
          </div>
        </div>

        {/* Metric 2: Heat Severity */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Heat Severity</span>
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="mt-1">
            <div className="text-xl font-extrabold text-rose-400 font-mono-code">
              {selectedZone.heatSeverityScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-rose-600 h-full rounded-full"
                style={{ width: `${selectedZone.heatSeverityScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* Metric 3: Heat Danger */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Heat Danger</span>
            <AlertTriangle className="w-3.5 h-3.5 text-fuchsia-400" />
          </div>
          <div className="mt-1">
            <div className="text-xl font-extrabold text-fuchsia-400 font-mono-code">
              {selectedZone.heatDangerIndex} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </div>
            <div className="text-[10px] text-fuchsia-300 font-semibold mt-0.5 truncate">
              {selectedZone.heatDanger}
            </div>
          </div>
        </div>

        {/* Metric 4: Elderly Percentage */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Elderly %</span>
            <Users className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="mt-1">
            <div className="text-xl font-extrabold text-cyan-300 font-mono-code">
              {selectedZone.elderlyPercentage}%
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              Senior Citizens (65+)
            </div>
          </div>
        </div>

        {/* Metric 5: AC Access */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>AC Access</span>
            <Wind className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="mt-1">
            <div className={`text-xl font-extrabold font-mono-code ${selectedZone.acAccess < 60 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {selectedZone.acAccess}%
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              {selectedZone.acAccess < 60 ? '⚠️ High Deficit' : 'Standard Coverage'}
            </div>
          </div>
        </div>

        {/* Metric 6: Cooling-Center Distance */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Shelter Distance</span>
            <Navigation className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="mt-1">
            <div className="text-xl font-extrabold text-indigo-300 font-mono-code">
              {selectedZone.coolingCenterDistance} km
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-500" /> {selectedZone.coolingCenterWalkTime} min walk
            </div>
          </div>
        </div>

        {/* Metric 7: Service Load Summary */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold">
            <span>Service Load</span>
            <Activity className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <div className="mt-1 space-y-1 text-[10px] font-mono-code">
            <div className="flex justify-between">
              <span className="text-slate-400 flex items-center gap-1"><Zap className="w-2.5 h-2.5 text-amber-400"/> Grid:</span>
              <span className="text-amber-400 font-bold">{selectedZone.serviceLoad.gridStress}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400 flex items-center gap-1"><Ambulance className="w-2.5 h-2.5 text-rose-400"/> EMS:</span>
              <span className="text-rose-400 font-bold">{selectedZone.serviceLoad.emsLoad}%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Hourly Temperature & Heat Index Recharts Visual */}
      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">24-Hour Thermal Projection Curve</span>
            <span className="text-[10px] font-mono-code bg-slate-800 text-cyan-300 px-2 py-0.5 rounded">
              Peak Thermal Window: 14:00 - 16:00
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono-code">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Surface Temp (°C)
            </span>
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Apparent Heat Index (°C)
            </span>
          </div>
        </div>

        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedZone.hourlyForecast} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="heatIndexGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} domain={['auto', 'auto']} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.95)',
                  borderColor: '#334155',
                  borderRadius: '0.5rem',
                  fontSize: '12px',
                  color: '#f8fafc'
                }}
              />
              <Area type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#tempGradient)" name="Surface Temp (°C)" />
              <Area type="monotone" dataKey="heatIndex" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#heatIndexGradient)" name="Heat Index (°C)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
