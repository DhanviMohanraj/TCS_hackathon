import React from 'react';
import { SystemKpis } from '../types/heatwave';
import { TrendingUp } from 'lucide-react';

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
      return ((tempC * 9) / 5 + 32).toFixed(1) + '°F';
    }
    return tempC.toFixed(1) + '°C';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
      
      {/* Metric 1: Critical Hotspots */}
      <div className="civic-card p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#667085] font-medium">
          <span>Critical Hotspots</span>
          <span className="text-[11px] text-[#C62828] bg-[#FDF2F2] px-2 py-0.5 rounded font-mono font-medium flex items-center gap-1 border border-[#F87171]/20">
            <TrendingUp className="w-3 h-3" /> {kpis.hotspotsDelta}
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-[#17202A] font-mono">{kpis.hotspots}</span>
          <span className="text-xs text-[#667085]">Active Sensor Points</span>
        </div>
      </div>

      {/* Metric 2: Max Surface Temp */}
      <div className="civic-card p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#667085] font-medium">
          <span>Peak Surface Temperature</span>
          <button
            onClick={onToggleTempUnit}
            className="text-[10px] text-[#1F5E8C] bg-[#EBF3FA] hover:bg-[#D9E9F5] px-1.5 py-0.5 rounded font-mono font-medium transition-colors"
          >
            °{tempUnit} (Toggle)
          </button>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-[#C62828] font-mono">{displayTemp(kpis.maxTemp)}</span>
          <span className="text-xs text-[#667085] truncate max-w-[140px]" title={kpis.maxTempLocation}>
            {kpis.maxTempLocation.split(' (')[0]}
          </span>
        </div>
      </div>

      {/* Metric 3: Exposed Population */}
      <div className="civic-card p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#667085] font-medium">
          <span>Exposed Population</span>
          <span className="text-[11px] text-[#E67E22] bg-[#FDF7F2] px-2 py-0.5 rounded font-medium border border-[#E67E22]/20">
            High Exposure
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-[#17202A] font-mono">
            {kpis.exposedPopulation.toLocaleString()}
          </span>
          <span className="text-xs text-[#667085]">Vulnerable Citizens</span>
        </div>
      </div>

      {/* Metric 4: Critical Zones */}
      <div className="civic-card p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-[#667085] font-medium">
          <span>Critical Hazard Zones</span>
          <button
            onClick={onSelectCriticalZonesFilter}
            className="text-[11px] text-[#1F5E8C] hover:underline font-medium"
          >
            Inspect Zones →
          </button>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <span className="text-2xl font-semibold text-[#C62828] font-mono">{kpis.criticalZones} / 8</span>
          <span className="text-xs text-[#667085]">Level 4/5 Index</span>
        </div>
      </div>

    </div>
  );
};
