import React, { useState, useEffect } from 'react';
import { SystemKpis } from '../types/heatwave';
import { MapPin, Clock, ShieldCheck, AlertCircle } from 'lucide-react';

interface HeaderProps {
  kpis: SystemKpis;
  selectedCity: string;
  onSelectCity: (city: string) => void;
  scenario: string;
  onSelectScenario: (scenario: string) => void;
  onOpenApprovalModal: () => void;
  approvedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  kpis,
  selectedCity,
  onSelectCity,
  scenario,
  onSelectScenario,
  onOpenApprovalModal,
  approvedCount
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-white border-b border-[#E4E7EC] px-6 py-3 shadow-subtle sticky top-0 z-30">
      <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Brand Title & Subtitle */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-[#1F5E8C] text-white flex items-center justify-center font-bold text-sm tracking-tight">
            TG
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold text-[#17202A] tracking-tight">
                THERMALGUARD <span className="text-[#1F5E8C] font-mono text-sm">AI</span>
              </h1>
              <span className="text-xs text-[#667085] font-normal">|</span>
              <span className="text-xs text-[#667085] font-medium">Urban Heat Intelligence</span>
            </div>
          </div>
        </div>

        {/* Center Minimal Status Indicator & Dropdowns */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          
          {/* Status Indicator Tag */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#FDF2F2] text-[#C62828] border border-[#F87171]/30 rounded-md font-medium">
            <span className="w-2 h-2 rounded-full bg-[#C62828] animate-ping" />
            <span>Level 4 Emergency Active</span>
          </div>

          <div className="h-4 w-px bg-[#E4E7EC]" />

          {/* City Selector */}
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#667085]" />
            <select
              value={selectedCity}
              onChange={(e) => onSelectCity(e.target.value)}
              className="bg-[#F7F8FA] text-[#17202A] border border-[#E4E7EC] rounded-md px-2.5 py-1 text-xs font-medium focus:outline-none focus:border-[#1F5E8C] cursor-pointer"
            >
              <option value="Phoenix Metro (UHI Zone)">Phoenix Metro (UHI Zone)</option>
              <option value="Austin Urban Basin">Austin Urban Basin</option>
              <option value="Los Angeles Metropolitan">Los Angeles Metropolitan</option>
              <option value="Delhi Capital Territory">Delhi Capital Territory</option>
            </select>
          </div>

          <div className="h-4 w-px bg-[#E4E7EC]" />

          {/* Scenario Selector */}
          <select
            value={scenario}
            onChange={(e) => onSelectScenario(e.target.value)}
            className="bg-[#F7F8FA] text-[#1F5E8C] border border-[#E4E7EC] rounded-md px-2.5 py-1 text-xs font-medium focus:outline-none focus:border-[#1F5E8C] cursor-pointer"
          >
            <option value="Current Peak Heat (47.8°C)">Scenario: Baseline Peak Heat</option>
            <option value="+2.5°C Extreme Heatwave Spike">Scenario: +2.5°C Heat Surge</option>
            <option value="Nighttime Heat Trap (No Cooling)">Scenario: Night Heat Trap</option>
          </select>
        </div>

        {/* Right Section: Time & Approval Action */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-1 text-xs text-[#667085] font-mono">
            <Clock className="w-3.5 h-3.5 text-[#667085]" />
            <span>{time || '10:15:00 UTC'}</span>
          </div>

          <button
            onClick={onOpenApprovalModal}
            className="bg-[#1F5E8C] hover:bg-[#16476B] text-white text-xs font-medium px-3.5 py-1.5 rounded-md border border-[#16476B] transition-colors flex items-center gap-2 shadow-subtle"
          >
            <span>Review Response Plan</span>
            {approvedCount > 0 && (
              <span className="bg-[#16476B] text-white text-[10px] px-1.5 py-0.5 rounded font-mono">
                {approvedCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
