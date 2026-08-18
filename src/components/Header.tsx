import React, { useState, useEffect } from 'react';
import { ShieldAlert, Flame, Activity, Clock, MapPin, Radio, AlertTriangle, ShieldCheck } from 'lucide-react';
import { SystemKpis } from '../types/heatwave';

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
    <header className="sticky top-0 z-40 bg-[#070b15]/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 shadow-2xl">
      <div className="max-w-[1920px] mx-auto flex flex-col xl:flex-row items-center justify-between gap-4">
        
        {/* Left Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-rose-600 via-amber-600 to-rose-700 shadow-lg shadow-rose-900/40 border border-rose-400/30">
            <Flame className="w-6 h-6 text-yellow-300 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-rose-300 bg-clip-text text-transparent">
                THERMALGUARD <span className="text-rose-500 font-mono-code text-xl">AI</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono-code uppercase font-semibold bg-rose-950/80 text-rose-300 border border-rose-600/40 rounded-full flex items-center gap-1.5 shadow-inner">
                <Radio className="w-3 h-3 animate-pulse text-rose-400" /> Live Grid Telemetry
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <span>Municipal Urban Heatwave Decision-Support Platform</span>
              <span className="text-slate-600">•</span>
              <span className="text-cyan-400 font-mono-code">US-PHX Grid Zone</span>
            </p>
          </div>
        </div>

        {/* Center Banner / Status Telemetry */}
        <div className="hidden lg:flex items-center gap-4 bg-slate-900/70 border border-slate-800 rounded-xl px-4 py-1.5 shadow-inner">
          <div className="flex items-center gap-2 text-rose-400 font-mono-code text-xs font-semibold px-2 py-1 rounded-md bg-rose-950/40 border border-rose-800/40">
            <AlertTriangle className="w-4 h-4 text-rose-500 animate-pulse" />
            <span>{kpis.activeAlertLevel}</span>
          </div>

          <div className="h-4 w-px bg-slate-800" />

          {/* City Selector */}
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={selectedCity}
              onChange={(e) => onSelectCity(e.target.value)}
              className="bg-slate-950 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700 px-2.5 py-1 focus:ring-1 focus:ring-rose-500 focus:outline-none cursor-pointer"
            >
              <option value="Phoenix Metro (UHI Zone)">Phoenix Metro (UHI Zone)</option>
              <option value="Austin Urban Basin">Austin Urban Basin</option>
              <option value="Los Angeles Metropolitan">Los Angeles Metropolitan</option>
              <option value="Delhi Capital Territory">Delhi Capital Territory</option>
            </select>
          </div>

          <div className="h-4 w-px bg-slate-800" />

          {/* Scenario Selector */}
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={scenario}
              onChange={(e) => onSelectScenario(e.target.value)}
              className="bg-slate-950 text-amber-300 text-xs font-mono-code rounded-lg border border-amber-900/50 px-2.5 py-1 focus:ring-1 focus:ring-amber-500 focus:outline-none cursor-pointer"
            >
              <option value="Current Peak Heat (47.8°C)">Current Peak Heat (47.8°C)</option>
              <option value="+2.5°C Extreme Heatwave Spike">+2.5°C Extreme Heatwave Spike</option>
              <option value="Nighttime Heat Trap (No Cooling)">Nighttime Heat Trap (No Cooling)</option>
            </select>
          </div>
        </div>

        {/* Right Section: Time & Approval Action */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end font-mono-code text-right">
            <div className="flex items-center gap-1.5 text-xs text-cyan-300">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{time || '10:15:00 UTC'}</span>
            </div>
            <span className="text-[10px] text-slate-400">REFRESH RATE: 1000ms</span>
          </div>

          <button
            onClick={onOpenApprovalModal}
            className="group relative flex items-center gap-2 bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-rose-950/60 border border-rose-400/40 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ShieldAlert className="w-4 h-4 text-yellow-200 group-hover:rotate-12 transition-transform" />
            <span>APPROVE TACTICAL RESPONSE PLAN</span>
            {approvedCount > 0 && (
              <span className="ml-1 bg-emerald-950 text-emerald-300 text-[10px] font-mono-code px-1.5 py-0.5 rounded-md border border-emerald-500/40 flex items-center gap-0.5">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> {approvedCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
