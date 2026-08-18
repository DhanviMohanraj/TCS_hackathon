import React from 'react';
import { ResponseActionCard } from '../types/heatwave';
import { Truck, CheckCircle2, ShieldAlert, Clock, AlertTriangle, Play, Sparkles, UserCheck } from 'lucide-react';

interface ImmediateResponseCardsProps {
  cards: ResponseActionCard[];
  onToggleDispatchStatus: (cardId: string) => void;
  selectedZoneId?: string;
  onOpenApprovalModal: () => void;
}

export const ImmediateResponseCards: React.FC<ImmediateResponseCardsProps> = ({
  cards,
  onToggleDispatchStatus,
  selectedZoneId,
  onOpenApprovalModal
}) => {
  // Filter cards to selected zone or show all
  const filteredCards = selectedZoneId
    ? cards.filter(c => c.zoneId === selectedZoneId)
    : cards;

  const displayCards = filteredCards.length > 0 ? filteredCards : cards;

  const getPriorityBadge = (priority: string) => {
    if (priority.includes('P1') || priority.includes('CRITICAL')) {
      return 'bg-rose-950/80 text-rose-300 border-rose-700/60 glow-red';
    }
    if (priority.includes('P2') || priority.includes('HIGH')) {
      return 'bg-amber-950/80 text-amber-300 border-amber-700/60';
    }
    return 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'DISPATCHED':
      case 'ACTIVE':
        return 'bg-emerald-950 text-emerald-300 border-emerald-500/50 flex items-center gap-1';
      case 'COMPLETED':
        return 'bg-cyan-950 text-cyan-300 border-cyan-500/50 flex items-center gap-1';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700 flex items-center gap-1';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-2xl flex flex-col gap-4">
      
      {/* Section Title */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Truck className="w-5 h-5 text-rose-400" />
            Immediate-Response Tactical Intervention Cards
          </h3>
          <p className="text-xs text-slate-400">Actionable emergency measures ready for rapid deployment</p>
        </div>

        <button
          onClick={onOpenApprovalModal}
          className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-rose-300 px-3 py-1.5 rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5"
        >
          <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> Batch Approval Protocol
        </button>
      </div>

      {/* Grid of Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {displayCards.map((card) => {
          const isDispatched = card.status === 'DISPATCHED' || card.status === 'ACTIVE';

          return (
            <div
              key={card.id}
              className={`bg-slate-900/80 rounded-xl p-4 border transition-all duration-300 flex flex-col justify-between relative overflow-hidden group ${
                isDispatched ? 'border-emerald-500/50 bg-emerald-950/10' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Header: Priority & Status */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`px-2 py-0.5 text-[10px] font-mono-code font-bold uppercase rounded border ${getPriorityBadge(card.priority)}`}>
                    {card.priority}
                  </span>

                  <span className={`px-2 py-0.5 text-[10px] font-mono-code font-bold rounded border ${getStatusBadge(card.status)}`}>
                    {isDispatched && <CheckCircle2 className="w-3 h-3 text-emerald-400 animate-pulse" />}
                    {card.status}
                  </span>
                </div>

                {/* Card Title */}
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-300 transition-colors leading-snug">
                  {card.title}
                </h4>

                <span className="text-[10px] font-mono-code text-cyan-400 block mt-1">
                  Target: {card.zoneName}
                </span>

                <p className="text-xs text-slate-300 mt-2 leading-relaxed line-clamp-3">
                  {card.description}
                </p>
              </div>

              {/* Footer: Metadata & Action Toggle */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono-code">
                  <span className="flex items-center gap-1"><UserCheck className="w-3 h-3 text-slate-500" /> Pop: {card.targetPopulation.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-500" /> ETA: {card.estimatedEta}</span>
                </div>

                <div className="text-[10px] text-slate-400 truncate" title={card.resourceAssigned}>
                  Resource: <strong className="text-slate-200">{card.resourceAssigned}</strong>
                </div>

                <button
                  onClick={() => onToggleDispatchStatus(card.id)}
                  className={`w-full py-2 px-3 rounded-lg font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                    isDispatched
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-600/50 hover:bg-emerald-900/60'
                      : 'bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white shadow-md shadow-rose-950/40'
                  }`}
                >
                  {isDispatched ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>DISPATCHED (Click to Reset)</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200" />
                      <span>DISPATCH INTERVENTION</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
