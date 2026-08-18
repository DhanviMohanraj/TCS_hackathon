import React, { useState } from 'react';
import { MitigationStrategy } from '../types/heatwave';
import { Layers, ArrowUpDown, DollarSign, Thermometer, ShieldCheck, CheckCircle, Sparkles, Filter, Info } from 'lucide-react';

interface MitigationTableProps {
  strategies: MitigationStrategy[];
}

export const MitigationTable: React.FC<MitigationTableProps> = ({ strategies }) => {
  const [sortField, setSortField] = useState<keyof MitigationStrategy>('tempReduction');
  const [sortAsc, setSortAsc] = useState<boolean>(true); // lowest negative number means max cooling
  const [simulatedStrategyId, setSimulatedStrategyId] = useState<string | null>(null);

  const handleSort = (field: keyof MitigationStrategy) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const sortedStrategies = [...strategies].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === 'number' && typeof valB === 'number') {
      return sortAsc ? valA - valB : valB - valA;
    }
    return 0;
  });

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-2xl flex flex-col gap-4">
      
      {/* Table Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            Long-Term Urban Heat Mitigation Comparison Matrix
          </h3>
          <p className="text-xs text-slate-400">Strategic urban planning ROI, temperature delta, and mortality risk reduction scenarios</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono-code text-cyan-300">
          <span className="bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/50 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> SIMULATION ENGINE READY
          </span>
        </div>
      </div>

      {/* Interactive Table Container */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/60">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-900/90 text-slate-300 font-mono-code border-b border-slate-800 uppercase text-[10px]">
              <th className="p-3">Strategy Name</th>
              <th className="p-3">Category</th>
              <th className="p-3 cursor-pointer hover:text-amber-300 transition-colors" onClick={() => handleSort('tempReduction')}>
                <div className="flex items-center gap-1">
                  Temp Reduction <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 cursor-pointer hover:text-amber-300 transition-colors" onClick={() => handleSort('costMillion')}>
                <div className="flex items-center gap-1">
                  Cost ($M) <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3">Target Zones</th>
              <th className="p-3 cursor-pointer hover:text-amber-300 transition-colors" onClick={() => handleSort('timelineMonths')}>
                <div className="flex items-center gap-1">
                  Timeline <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3">ROI Ratio</th>
              <th className="p-3 cursor-pointer hover:text-amber-300 transition-colors" onClick={() => handleSort('mortalityReductionPct')}>
                <div className="flex items-center gap-1">
                  Mortality Δ <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80">
            {sortedStrategies.map((strat) => {
              const isSimulated = simulatedStrategyId === strat.id;

              return (
                <tr
                  key={strat.id}
                  className={`hover:bg-slate-900/80 transition-colors ${
                    isSimulated ? 'bg-cyan-950/20 border-l-4 border-l-cyan-400' : ''
                  }`}
                >
                  <td className="p-3 font-bold text-slate-100">
                    {strat.name}
                    <div className="text-[10px] font-normal text-slate-400 mt-0.5">
                      Co-benefits: {strat.coBenefits.join(' • ')}
                    </div>
                  </td>
                  <td className="p-3 font-mono-code text-cyan-300">
                    <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {strat.category}
                    </span>
                  </td>
                  <td className="p-3 font-mono-code font-bold text-emerald-400 text-sm">
                    {strat.tempReduction}°C
                  </td>
                  <td className="p-3 font-mono-code text-amber-300">
                    ${strat.costMillion}M
                  </td>
                  <td className="p-3 font-mono-code text-slate-300">
                    {strat.targetZones.join(', ')}
                  </td>
                  <td className="p-3 font-mono-code text-slate-300">
                    {strat.timelineMonths} mos
                  </td>
                  <td className="p-3 font-mono-code font-bold text-fuchsia-300">
                    {strat.roiRatio}
                  </td>
                  <td className="p-3 font-mono-code font-bold text-rose-400">
                    -{strat.mortalityReductionPct}%
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSimulatedStrategyId(isSimulated ? null : strat.id)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                        isSimulated
                          ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/50'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                      }`}
                    >
                      {isSimulated ? '✓ Active Simulation' : 'Simulate Strategy'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Simulation Feedback Alert */}
      {simulatedStrategyId && (
        <div className="bg-cyan-950/40 border border-cyan-700/50 rounded-xl p-3 flex items-center justify-between text-xs text-cyan-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
            <span>
              <strong>Simulation Mode Active:</strong> Projecting citywide thermal reduction of up to{' '}
              {strategies.find(s => s.id === simulatedStrategyId)?.tempReduction}°C across target zones.
            </span>
          </div>
          <button
            onClick={() => setSimulatedStrategyId(null)}
            className="text-[10px] underline hover:text-white"
          >
            Clear Simulation
          </button>
        </div>
      )}

    </div>
  );
};
