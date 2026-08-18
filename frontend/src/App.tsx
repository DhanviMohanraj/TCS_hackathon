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

export function App() {
  const [zones, setZones] = useState<Zone[]>(MOCK_ZONES);
  const [selectedZoneId, setSelectedZoneId] = useState<string>('z-02');
  const [mapMode, setMapMode] = useState<MapMode>('HEAT_SEVERITY');
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [selectedCity, setSelectedCity] = useState<string>('Phoenix Metro (UHI Zone)');
  const [scenario, setScenario] = useState<string>('Current Peak Heat (47.8°C)');
  const [responseCards, setResponseCards] = useState<ResponseActionCard[]>(MOCK_RESPONSE_CARDS);
  const [approvalLogs, setApprovalLogs] = useState<ApprovalLogEntry[]>(INITIAL_APPROVAL_LOGS);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState<boolean>(false);

  const maxTemp = Math.max(...zones.map(z => z.temperature));
  const maxTempZone = zones.find(z => z.temperature === maxTemp);
  const criticalCount = zones.filter(z => z.heatDangerIndex >= 80).length;

  const currentKpis = {
    ...INITIAL_KPIS,
    maxTemp: maxTemp,
    maxTempLocation: maxTempZone ? `${maxTempZone.name} (${maxTempZone.code})` : INITIAL_KPIS.maxTempLocation,
    criticalZones: criticalCount
  };

  const selectedZone = zones.find(z => z.id === selectedZoneId) || zones[0];

  const handleToggleTempUnit = () => {
    setTempUnit(prev => (prev === 'C' ? 'F' : 'C'));
  };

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

  const handleConfirmApproval = (commanderName: string, role: string, logEntry: ApprovalLogEntry) => {
    setResponseCards(prev => prev.map(c => ({ ...c, status: 'DISPATCHED' })));
    setApprovalLogs(prev => [logEntry, ...prev]);
  };

  const handleSelectCriticalZonesFilter = () => {
    const firstCritical = zones.find(z => z.heatDangerIndex >= 90);
    if (firstCritical) {
      setSelectedZoneId(firstCritical.id);
    }
  };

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
    <div className="min-h-screen bg-[#F7F8FA] text-[#17202A] flex flex-col font-sans">
      
      {/* 1. Header */}
      <Header
        kpis={currentKpis}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        scenario={scenario}
        onSelectScenario={handleScenarioChange}
        onOpenApprovalModal={() => setIsApprovalModalOpen(true)}
        approvedCount={approvalLogs.length}
      />

      {/* Main Dashboard Layout */}
      <main className="flex-1 max-w-[1800px] w-full mx-auto px-6 py-4 space-y-5">
        
        {/* 2. Top Telemetry KPI Cards */}
        <KpiCards
          kpis={currentKpis}
          tempUnit={tempUnit}
          onToggleTempUnit={handleToggleTempUnit}
          onSelectCriticalZonesFilter={handleSelectCriticalZonesFilter}
        />

        {/* 3. Main Split View: Left Map (~60%) & Right Intelligence Panel (~40%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* Left 60%: Interactive Leaflet Map (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-semibold text-[#17202A] uppercase tracking-wider">
                Spatial Risk Sensor Grid Map
              </h2>
              <span className="text-[11px] font-mono text-[#667085]">
                Select zone marker for diagnostics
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

          {/* Right 40%: Zone Intelligence Panel (5 cols) */}
          <div className="lg:col-span-5">
            <ZoneDetailPanel
              selectedZone={selectedZone}
              tempUnit={tempUnit}
            />
          </div>

        </div>

        {/* 4. Evidence & Diagnostic Section */}
        <AiExplanationSection selectedZone={selectedZone} />

        {/* 5. Immediate Tactical Interventions */}
        <ImmediateResponseCards
          cards={responseCards}
          onToggleDispatchStatus={handleToggleDispatchStatus}
          selectedZoneId={selectedZoneId}
          onOpenApprovalModal={() => setIsApprovalModalOpen(true)}
        />

        {/* 6. Long-Term Mitigation Comparison Matrix */}
        <MitigationTable strategies={MOCK_MITIGATION_STRATEGIES} />

        {/* 7. Footer */}
        <footer className="civic-card p-3 text-xs flex flex-wrap items-center justify-between text-[#667085] font-mono">
          <div>
            Audit Logs: <strong className="text-[#17202A]">{approvalLogs.length} official authorization records logged</strong>
          </div>
          <div>
            THERMALGUARD AI — Municipal Decision Support Platform
          </div>
        </footer>

      </main>

      {/* 8. Protocol Authorization Modal */}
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
