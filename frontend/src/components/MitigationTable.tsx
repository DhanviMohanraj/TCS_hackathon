import React, { useState } from 'react';
import { MitigationStrategy } from '../types/heatwave';
import { Layers, ArrowUpDown } from 'lucide-react';

interface MitigationTableProps {
  strategies: MitigationStrategy[];
}

export const MitigationTable: React.FC<MitigationTableProps> = ({ strategies }) => {
  const [sortField, setSortField] = useState<keyof MitigationStrategy>('tempReduction');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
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
    <div className="civic-card p-5 flex flex-col gap-4">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
        <div>
          <h3 className="text-base font-semibold text-[#17202A] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1F5E8C]" />
            Long-Term Urban Mitigation Strategy Matrix
          </h3>
          <p className="text-xs text-[#667085]">Comparative ROI, temperature delta, and mortality reduction scenarios</p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded border border-[#E4E7EC]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F7F8FA] text-[#667085] font-mono border-b border-[#E4E7EC] uppercase text-[10px]">
              <th className="p-3 font-semibold">Strategy Name</th>
              <th className="p-3 font-semibold">Category</th>
              <th className="p-3 font-semibold cursor-pointer hover:text-[#17202A]" onClick={() => handleSort('tempReduction')}>
                <div className="flex items-center gap-1">
                  Temp Reduction <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 font-semibold cursor-pointer hover:text-[#17202A]" onClick={() => handleSort('costMillion')}>
                <div className="flex items-center gap-1">
                  Cost ($M) <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 font-semibold">Target Zones</th>
              <th className="p-3 font-semibold cursor-pointer hover:text-[#17202A]" onClick={() => handleSort('timelineMonths')}>
                <div className="flex items-center gap-1">
                  Timeline <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 font-semibold">ROI Ratio</th>
              <th className="p-3 font-semibold cursor-pointer hover:text-[#17202A]" onClick={() => handleSort('mortalityReductionPct')}>
                <div className="flex items-center gap-1">
                  Mortality Δ <ArrowUpDown className="w-3 h-3" />
                </div>
              </th>
              <th className="p-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E7EC]">
            {sortedStrategies.map((strat) => {
              const isSimulated = simulatedStrategyId === strat.id;

              return (
                <tr
                  key={strat.id}
                  className={`hover:bg-[#F7F8FA] transition-colors ${
                    isSimulated ? 'bg-[#EBF3FA]' : ''
                  }`}
                >
                  <td className="p-3 font-medium text-[#17202A]">
                    {strat.name}
                    <div className="text-[10px] font-normal text-[#667085] mt-0.5">
                      Co-benefits: {strat.coBenefits.join(' • ')}
                    </div>
                  </td>
                  <td className="p-3 font-mono text-[#667085]">
                    <span className="bg-[#F7F8FA] px-2 py-0.5 rounded border border-[#E4E7EC]">
                      {strat.category}
                    </span>
                  </td>
                  <td className="p-3 font-mono font-semibold text-[#3A8F5C]">
                    {strat.tempReduction}°C
                  </td>
                  <td className="p-3 font-mono text-[#17202A]">
                    ${strat.costMillion}M
                  </td>
                  <td className="p-3 font-mono text-[#667085]">
                    {strat.targetZones.join(', ')}
                  </td>
                  <td className="p-3 font-mono text-[#667085]">
                    {strat.timelineMonths} mos
                  </td>
                  <td className="p-3 font-mono font-medium text-[#1F5E8C]">
                    {strat.roiRatio}
                  </td>
                  <td className="p-3 font-mono font-semibold text-[#C62828]">
                    -{strat.mortalityReductionPct}%
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => setSimulatedStrategyId(isSimulated ? null : strat.id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                        isSimulated
                          ? 'bg-[#1F5E8C] text-white'
                          : 'bg-[#F7F8FA] hover:bg-[#EBF3FA] text-[#17202A] border border-[#E4E7EC]'
                      }`}
                    >
                      {isSimulated ? 'Simulating' : 'Simulate Strategy'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {simulatedStrategyId && (
        <div className="bg-[#EBF3FA] border border-[#1F5E8C]/30 rounded p-2.5 flex items-center justify-between text-xs text-[#1F5E8C]">
          <span>
            <strong>Simulation Mode Active:</strong> Projecting citywide thermal reduction of up to{' '}
            {strategies.find(s => s.id === simulatedStrategyId)?.tempReduction}°C across target zones.
          </span>
          <button
            onClick={() => setSimulatedStrategyId(null)}
            className="text-[11px] underline font-medium hover:text-[#16476B]"
          >
            Clear Simulation
          </button>
        </div>
      )}

    </div>
  );
};
