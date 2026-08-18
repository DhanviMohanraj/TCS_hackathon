import React from 'react';
import { Zone } from '../types/heatwave';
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

  const getRiskBadge = (level: string) => {
    if (level === 'Critical' || level === 'Extreme Danger') {
      return 'bg-[#FDF2F2] text-[#C62828] border-[#F87171]/30';
    }
    if (level === 'Severe' || level === 'Danger') {
      return 'bg-[#FDF7F2] text-[#E67E22] border-[#E67E22]/30';
    }
    if (level === 'High' || level === 'Warning') {
      return 'bg-[#FEFBF0] text-[#D4A72C] border-[#D4A72C]/30';
    }
    return 'bg-[#F2F9F4] text-[#3A8F5C] border-[#3A8F5C]/30';
  };

  return (
    <div className="civic-card p-5 flex flex-col gap-4">
      
      {/* Zone Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[#17202A]">{selectedZone.name}</h2>
            <span className="font-mono text-xs text-[#667085] bg-[#F7F8FA] px-1.5 py-0.5 rounded border border-[#E4E7EC]">
              {selectedZone.code}
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-0.5">
            Zone Population: {selectedZone.populationAtRisk.toLocaleString()} residents
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 text-xs font-medium rounded border ${getRiskBadge(selectedZone.heatDanger)}`}>
            Danger: {selectedZone.heatDangerIndex}/100
          </span>
        </div>
      </div>

      {/* 7 Required Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        
        {/* Metric 1: Temperature */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">Temperature</span>
          <span className="text-lg font-semibold text-[#17202A] font-mono mt-0.5 block">
            {formatTemp(selectedZone.temperature)}
          </span>
          <span className="text-[10px] text-[#667085] block">Air: {formatTemp(selectedZone.airTemperature)}</span>
        </div>

        {/* Metric 2: Heat Severity */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">Heat Severity</span>
          <span className="text-lg font-semibold text-[#C62828] font-mono mt-0.5 block">
            {selectedZone.heatSeverityScore} / 100
          </span>
          <span className="text-[10px] text-[#667085] block">{selectedZone.heatSeverity} Risk</span>
        </div>

        {/* Metric 3: Heat Danger */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">Heat Danger Index</span>
          <span className="text-lg font-semibold text-[#17202A] font-mono mt-0.5 block">
            {selectedZone.heatDangerIndex} / 100
          </span>
          <span className="text-[10px] text-[#667085] block truncate">{selectedZone.heatDanger}</span>
        </div>

        {/* Metric 4: Elderly Percentage */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">Elderly (65+)</span>
          <span className="text-lg font-semibold text-[#17202A] font-mono mt-0.5 block">
            {selectedZone.elderlyPercentage}%
          </span>
          <span className="text-[10px] text-[#667085] block">Demographic risk</span>
        </div>

        {/* Metric 5: AC Access */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">AC Access Rate</span>
          <span className={`text-lg font-semibold font-mono mt-0.5 block ${selectedZone.acAccess < 60 ? 'text-[#C62828]' : 'text-[#3A8F5C]'}`}>
            {selectedZone.acAccess}%
          </span>
          <span className="text-[10px] text-[#667085] block">
            {selectedZone.acAccess < 60 ? 'AC Deficit Warning' : 'Adequate Coverage'}
          </span>
        </div>

        {/* Metric 6: Cooling Shelter Distance */}
        <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-2.5">
          <span className="text-[11px] text-[#667085] block font-medium">Shelter Distance</span>
          <span className="text-lg font-semibold text-[#17202A] font-mono mt-0.5 block">
            {selectedZone.coolingCenterDistance} km
          </span>
          <span className="text-[10px] text-[#667085] block">{selectedZone.coolingCenterWalkTime} min walk</span>
        </div>

      </div>

      {/* Metric 7: Municipal Service Load */}
      <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-3">
        <span className="text-xs font-medium text-[#17202A] block mb-2">Municipal Service Load Telemetry</span>
        <div className="grid grid-cols-3 gap-2 text-xs font-mono">
          <div>
            <span className="text-[10px] text-[#667085] block font-sans">Power Grid:</span>
            <span className="font-semibold text-[#17202A]">{selectedZone.serviceLoad.gridStress}%</span>
          </div>
          <div>
            <span className="text-[10px] text-[#667085] block font-sans">EMS Response:</span>
            <span className="font-semibold text-[#C62828]">{selectedZone.serviceLoad.emsLoad}%</span>
          </div>
          <div>
            <span className="text-[10px] text-[#667085] block font-sans">Water Demand:</span>
            <span className="font-semibold text-[#17202A]">{selectedZone.serviceLoad.waterDemand}%</span>
          </div>
        </div>
      </div>

      {/* 24-Hour Temperature Curve */}
      <div className="border-t border-[#E4E7EC] pt-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#17202A]">24-Hour Surface Temperature Projection</span>
          <span className="text-[10px] font-mono text-[#667085]">Peak Window: 14:00 - 16:00</span>
        </div>

        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={selectedZone.hourlyForecast} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E7EC" />
              <XAxis dataKey="time" stroke="#667085" fontSize={10} tickLine={false} />
              <YAxis stroke="#667085" fontSize={10} domain={['auto', 'auto']} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E4E7EC',
                  borderRadius: '0.375rem',
                  fontSize: '11px',
                  color: '#17202A'
                }}
              />
              <Area type="monotone" dataKey="temp" stroke="#1F5E8C" strokeWidth={1.5} fill="#EBF3FA" name="Temp (°C)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
