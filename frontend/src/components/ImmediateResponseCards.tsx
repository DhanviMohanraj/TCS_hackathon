import React from 'react';
import { ResponseActionCard } from '../types/heatwave';
import { Truck, CheckCircle2, Play } from 'lucide-react';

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
  const filteredCards = selectedZoneId
    ? cards.filter(c => c.zoneId === selectedZoneId)
    : cards;

  const displayCards = filteredCards.length > 0 ? filteredCards : cards;

  const getPriorityBadge = (priority: string) => {
    if (priority.includes('P1') || priority.includes('CRITICAL')) {
      return 'bg-[#FDF2F2] text-[#C62828] border-[#F87171]/30';
    }
    if (priority.includes('P2') || priority.includes('HIGH')) {
      return 'bg-[#FDF7F2] text-[#E67E22] border-[#E67E22]/30';
    }
    return 'bg-[#FEFBF0] text-[#D4A72C] border-[#D4A72C]/30';
  };

  return (
    <div className="civic-card p-5 flex flex-col gap-4">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
        <div>
          <h3 className="text-base font-semibold text-[#17202A] flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#1F5E8C]" />
            Immediate-Response Tactical Action Plan
          </h3>
          <p className="text-xs text-[#667085]">Actionable field interventions ready for municipal execution</p>
        </div>

        <button
          onClick={onOpenApprovalModal}
          className="text-xs font-medium text-[#1F5E8C] bg-[#EBF3FA] hover:bg-[#D9E9F5] px-3 py-1.5 rounded border border-[#1F5E8C]/30 transition-colors"
        >
          Review & Batch Authorize
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {displayCards.map((card) => {
          const isDispatched = card.status === 'DISPATCHED' || card.status === 'ACTIVE';

          return (
            <div
              key={card.id}
              className={`bg-white rounded-md p-4 border transition-colors flex flex-col justify-between ${
                isDispatched ? 'border-[#3A8F5C] bg-[#F2F9F4]/40' : 'border-[#E4E7EC]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`px-2 py-0.5 text-[10px] font-mono font-medium rounded border ${getPriorityBadge(card.priority)}`}>
                    {card.priority}
                  </span>

                  <span className={`px-2 py-0.5 text-[10px] font-mono font-medium rounded border ${
                    isDispatched ? 'bg-[#F2F9F4] text-[#3A8F5C] border-[#3A8F5C]/30' : 'bg-[#F7F8FA] text-[#667085] border-[#E4E7EC]'
                  }`}>
                    {card.status}
                  </span>
                </div>

                <h4 className="text-sm font-semibold text-[#17202A] leading-snug">
                  {card.title}
                </h4>

                <span className="text-[11px] font-mono text-[#1F5E8C] block mt-1">
                  Target: {card.zoneName}
                </span>

                <p className="text-xs text-[#667085] mt-2 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4E7EC] space-y-2 text-xs">
                <div className="flex justify-between text-[#667085] text-[11px] font-mono">
                  <span>Pop: {card.targetPopulation.toLocaleString()}</span>
                  <span>ETA: {card.estimatedEta}</span>
                </div>

                <div className="text-[10px] text-[#667085] truncate" title={card.resourceAssigned}>
                  Resource: <strong className="text-[#17202A]">{card.resourceAssigned}</strong>
                </div>

                <button
                  onClick={() => onToggleDispatchStatus(card.id)}
                  className={`w-full py-1.5 px-3 rounded font-medium text-xs transition-colors flex items-center justify-center gap-1.5 ${
                    isDispatched
                      ? 'bg-[#F2F9F4] text-[#3A8F5C] border border-[#3A8F5C]/30 hover:bg-[#E2F3E7]'
                      : 'bg-[#1F5E8C] hover:bg-[#16476B] text-white'
                  }`}
                >
                  {isDispatched ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3A8F5C]" />
                      <span>DISPATCHED (Click to Reset)</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Dispatch Intervention</span>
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
