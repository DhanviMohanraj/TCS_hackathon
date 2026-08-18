import React, { useState } from 'react';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { HeatMap } from './components/HeatMap';
import { ZoneDetailPanel } from './components/ZoneDetailPanel';
import { AiExplanationSection } from './components/AiExplanationSection';
import { ImmediateResponseCards } from './components/ImmediateResponseCards';
import { MitigationTable } from './components/MitigationTable';
import { HumanApprovalModal } from './components/HumanApprovalModal';

import {
  INITIAL_KPIS,
  MOCK_ZONES,
  MOCK_RESPONSE_CARDS,
  MOCK_MITIGATION_STRATEGIES,
  INITIAL_APPROVAL_LOGS
} from './data/mockHeatwaveData';
import { Zone, MapMode, ResponseActionCard, ApprovalLogEntry } from './types/heatwave';
import { ShieldCheck, History, Radio } from 'lucide-react';

export function App() {
  const [zones, setZones] = useState<Zone[]>(MOCK_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('z-02'); // Default to high-vulnerability zone
  const [mapMode, setMapMode] = useState<MapMode>('HEAT_SEVERITY');
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [selectedCity, setSelectedCity] = useState<string>('Phoenix Metro (UHI Zone)');
  const [scenario, setScenario] = useState<string>('Current Peak Heat (47.8°C)');
  const [responseCards, setResponseCards] = useState<ResponseActionCard[]>(MOCK_RESPONSE_CARDS);
  const [approvalLogs, setApprovalLogs] = useState<ApprovalLogEntry[]>(INITIAL_APPROVAL_LOGS);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState<boolean>(false);

  // Compute active dynamic KPIs based on current state & scenario
  const maxTemp = Math.max(...zones.map(z => z.temperature));
  const maxTempZone = zones.find(z => z.temperature === maxTemp);
  const criticalCount = zones.filter(z => z.heatDangerIndex >= 80).length;

  const currentKpis = {
    ...INITIAL_KPIS,
    maxTemp: maxTemp,
    maxTempLocation: maxTempZone ? `${maxTempZone.name} (${maxTempZone.code})` : INITIAL_KPIS.maxTempLocation,
    criticalZones: criticalCount
  };

  // Currently selected zone object
  const selectedZone = zones.find(z => z.id === selectedZoneId) || zones[0];

  // Toggle unit Celsius / Fahrenheit
  const handleToggleTempUnit = () => {
    setTempUnit(prev => (prev === 'C' ? 'F' : 'C'));
  };

  // Toggle dispatch state for individual tactical action card
  const handleToggleDispatchStatus = (cardId: string) => {
    setResponseCards(prevCards =>
      prevCards.map(card => {
        if (card.id === cardId) {
          const nextStatus = card.status === 'READY' ? 'DISPATCHED' : 'READY';
          return { ...card, status: nextStatus };
        }
        return card;
      })
    );
  };

  // Handle Command Confirmation from Approval Modal
  const handleConfirmApproval = (commanderName: string, role: string, logEntry: ApprovalLogEntry) => {
    // Dispatch all cards
    setResponseCards(prev => prev.map(c => ({ ...c, status: 'DISPATCHED' })));
    // Add to approval logs
    setApprovalLogs(prev => [logEntry, ...prev]);
  };

  // Filter to critical zones when clicked on KPI card
  const handleSelectCriticalZonesFilter = () => {
    const firstCritical = zones.find(z => z.heatDangerIndex >= 90);
    if (firstCritical) {
      setSelectedZoneId(firstCritical.id);
    }
  };

  // Handle scenario change
  const handleScenarioChange = (newScenario: string) => {
    setScenario(newScenario);
    let delta = 0;
    if (newScenario.includes('+2.5°C')) delta = 2.5;
    if (newScenario.includes('Nighttime')) delta = -3.0;

    setZones(MOCK_ZONES.map(z => ({
      ...z,
      temperature: Math.round((z.temperature + delta) * 10) / 10,
      feelsLike: Math.round((z.feelsLike + delta) * 10) / 10,
      heatDangerIndex: Math.min(100, Math.max(10, Math.round(z.heatDangerIndex + (delta * 2))))
    })));
  };

  return (
    <div className="min-h-screen bg-[#070a11] text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      
      {/* 1. Master Emergency Header */}
      <Header
        kpis={currentKpis}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        scenario={scenario}
        onSelectScenario={handleScenarioChange}
        onOpenApprovalModal={() => setIsApprovalModalOpen(true)}
        approvedCount={approvalLogs.length}
      />

      {/* Main Dashboard Layout Container */}
      <main className="flex-1 max-w-[1920px] w-full mx-auto p-4 space-y-5">
        
        {/* 2. Top Telemetry KPI Cards */}
        <KpiCards
          kpis={currentKpis}
          tempUnit={tempUnit}
          onToggleTempUnit={handleToggleTempUnit}
          onSelectCriticalZonesFilter={handleSelectCriticalZonesFilter}
        />

        {/* 3. Primary Grid: Leaflet Map (Left) + Selected Zone Analytical Detail Panel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Left: Large Interactive Leaflet Heat Map (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
                Urban Heat Island Spatial Sensor Grid
              </h2>
              <span className="text-xs font-mono-code text-slate-400">
                Click any zone marker to view telemetry
              </span>
            </div>

            <HeatMap
              zones={zones}
              selectedZoneId={selectedZoneId}
              onSelectZone={(zone) => setSelectedZoneId(zone.id)}
              mapMode={mapMode}
              onToggleMapMode={setMapMode}
              tempUnit={tempUnit}
            />
          </div>

          {/* Right: Detailed Analytical Zone Panel (5 cols) */}
          <div className="lg:col-span-5">
            <ZoneDetailPanel
              selectedZone={selectedZone}
              tempUnit={tempUnit}
            />
          </div>

        </div>

        {/* 4. AI Explanation Section */}
        <AiExplanationSection selectedZone={selectedZone} />

        {/* 5. Immediate-Response Tactical Action Cards */}
        <ImmediateResponseCards
          cards={responseCards}
          onToggleDispatchStatus={handleToggleDispatchStatus}
          selectedZoneId={selectedZoneId}
          onOpenApprovalModal={() => setIsApprovalModalOpen(true)}
        />

        {/* 6. Long-Term Mitigation Comparison Table */}
        <MitigationTable strategies={MOCK_MITIGATION_STRATEGIES} />

        {/* 7. System Audit Trail Footer Bar */}
        <footer className="glass-panel rounded-xl p-4 border border-slate-800 text-xs flex flex-wrap items-center justify-between gap-3 text-slate-400 font-mono-code">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-cyan-400" />
            <span>Audit Trail Logs: <strong className="text-slate-200">{approvalLogs.length} official approval records logged</strong></span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> ThermalGuard AI Engine v4.2 (Verified)
            </span>
            <span>Municipal Decision Support System</span>
          </div>
        </footer>

      </main>

      {/* 8. Human Approval Command Modal */}
      <HumanApprovalModal
        isOpen={isApprovalModalOpen}
        onClose={() => setIsApprovalModalOpen(false)}
        actionCards={responseCards}
        onConfirmApproval={handleConfirmApproval}
      />

    </div>
  );
}

export default App;
