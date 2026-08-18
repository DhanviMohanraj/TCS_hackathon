import React, { useState } from 'react';
import { Flame, Thermometer, Users, AlertOctagon, TrendingUp, Zap, ChevronRight } from 'lucide-react';
import { SystemKpis } from '../types/heatwave';

interface KpiCardsProps {
  kpis: SystemKpis;
  tempUnit: 'C' | 'F';
  onToggleTempUnit: () => void;
  onSelectCriticalZonesFilter: () => void;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  kpis,
  tempUnit,
  onToggleTempUnit,
  onSelectCriticalZonesFilter
}) => {
  const displayTemp = (tempC: number) => {
    if (tempUnit === 'F') {
      return ((tempC * 9) / 5 + 32).toFixed(1) + ' °F';
    }
    return tempC.toFixed(1) + ' °C';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
      
      {/* KPI 1: Hotspots */}
      <div className="glass-panel relative overflow-hidden rounded-2xl p-4 border-l-4 border-l-rose-500 hover:border-slate-700 transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Critical Hotspots</span>
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
            <Flame className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-white font-mono-code tracking-tight">{kpis.hotspots}</span>
          <span className="text-xs font-semibold text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-800/40 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> {kpis.hotspotsDelta}
          </span>
        </div>

        <p className="mt-2 text-[11px] text-slate-400">
          Detected via thermal satellite feed & IoT sensor array
        </p>

        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* KPI 2: Maximum Temperature */}
      <div className="glass-panel relative overflow-hidden rounded-2xl p-4 border-l-4 border-l-amber-500 hover:border-slate-700 transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Peak Surface Temp</span>
            <button
              onClick={onToggleTempUnit}
              className="text-[10px] font-mono-code font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 px-1.5 py-0.5 rounded border border-slate-700 transition-colors"
              title="Toggle Celsius / Fahrenheit"
            >
              °{tempUnit} (Switch)
            </button>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
            <Thermometer className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-amber-400 font-mono-code tracking-tight">
            {displayTemp(kpis.maxTemp)}
          </span>
          <span className="text-[10px] font-bold text-amber-300 bg-amber-950/70 px-2 py-0.5 rounded border border-amber-700/50 uppercase">
            Extreme Thermal
          </span>
        </div>

        <p className="mt-2 text-[11px] text-slate-300 truncate" title={kpis.maxTempLocation}>
          Location: <span className="text-amber-200 font-medium">{kpis.maxTempLocation}</span>
        </p>

        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* KPI 3: Exposed Population */}
      <div className="glass-panel relative overflow-hidden rounded-2xl p-4 border-l-4 border-l-cyan-500 hover:border-slate-700 transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Exposed Vulnerable Pop.</span>
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
            <Users className="w-5 h-5" />
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-cyan-300 font-mono-code tracking-tight">
            {kpis.exposedPopulation.toLocaleString()}
          </span>
          <span className="text-xs text-slate-400">citizens</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">Includes Seniors & High AC Deficit</span>
          <span className="text-cyan-400 font-semibold">High Priority</span>
        </div>

        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* KPI 4: Critical Zones */}
      <div className="glass-panel relative overflow-hidden rounded-2xl p-4 border-l-4 border-l-magenta-500 border-l-fuchsia-500 hover:border-slate-700 transition-all duration-300 group">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Critical Hazard Zones</span>
          <div className="w-9 h-9 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 group-hover:scale-110 transition-transform">
            <AlertOctagon className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        <div className="mt-2 flex items-baseline gap-3">
          <span className="text-3xl font-extrabold text-fuchsia-400 font-mono-code tracking-tight">
            {kpis.criticalZones} / 8
          </span>
          <span className="text-xs font-bold text-fuchsia-300 bg-fuchsia-950/70 px-2 py-0.5 rounded border border-fuchsia-800/50">
            Level 4/5 Hazard
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">Grid Load Status: <strong className="text-rose-400 font-mono-code">{kpis.gridStatus}</strong></span>
          <button
            onClick={onSelectCriticalZonesFilter}
            className="text-[10px] text-fuchsia-300 hover:text-white font-semibold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform"
          >
            Inspect <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="absolute top-0 right-0 w-24 h-24 bg-fuchsia-500/5 rounded-full blur-2xl pointer-events-none" />
      </div>

    </div>
  );
};
