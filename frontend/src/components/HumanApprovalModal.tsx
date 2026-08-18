import React, { useState } from 'react';
import { X, Check, Lock, ShieldCheck, AlertCircle } from 'lucide-react';
import { ResponseActionCard, ApprovalLogEntry } from '../types/heatwave';

interface HumanApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  actionCards: ResponseActionCard[];
  onConfirmApproval: (commanderName: string, role: string, logEntry: ApprovalLogEntry) => void;
}

export const HumanApprovalModal: React.FC<HumanApprovalModalProps> = ({
  isOpen,
  onClose,
  actionCards,
  onConfirmApproval
}) => {
  const [commanderName, setCommanderName] = useState<string>('Dr. Elena Vance');
  const [role, setRole] = useState<string>('Municipal Emergency Director');
  const [authPin, setAuthPin] = useState<string>('TG-8842-EXEC');
  const [selectedActions, setSelectedActions] = useState<string[]>(actionCards.map(c => c.id));
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isApprovedSuccess, setIsApprovedSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const toggleActionSelect = (id: string) => {
    if (selectedActions.includes(id)) {
      setSelectedActions(selectedActions.filter(aId => aId !== id));
    } else {
      setSelectedActions([...selectedActions, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commanderName || !authPin || selectedActions.length === 0) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newLog: ApprovalLogEntry = {
        id: `log-${Date.now().toString().slice(-4)}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' UTC',
        zoneId: 'multi',
        zoneName: 'Multiple Priority Zones',
        authorizedBy: commanderName,
        role: role,
        actionCount: selectedActions.length,
        status: 'APPROVED'
      };

      onConfirmApproval(commanderName, role, newLog);
      setIsSubmitting(false);
      setIsApprovedSuccess(true);

      setTimeout(() => {
        setIsApprovedSuccess(false);
        onClose();
      }, 1400);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      
      <div className="bg-white w-full max-w-lg rounded-lg border border-[#E4E7EC] shadow-dropdown overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#F7F8FA] px-5 py-3 border-b border-[#E4E7EC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#1F5E8C]" />
            <h3 className="text-sm font-semibold text-[#17202A]">
              Municipal Protocol Authorization Sign-Off
            </h3>
          </div>

          <button
            onClick={onClose}
            className="text-[#667085] hover:text-[#17202A] p-1 rounded hover:bg-[#EBF3FA] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {isApprovedSuccess ? (
          <div className="p-6 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#F2F9F4] border border-[#3A8F5C]/30 flex items-center justify-center text-[#3A8F5C]">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-base font-semibold text-[#17202A]">EMERGENCY ACTIONS DISPATCHED</h4>
            <p className="text-xs text-[#667085] max-w-sm">
              Sign-off recorded for {commanderName} ({role}). {selectedActions.length} response protocols authorized.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs">
            
            <div className="bg-[#FDF7F2] border border-[#E67E22]/30 rounded p-2.5 flex items-start gap-2 text-[#17202A]">
              <AlertCircle className="w-4 h-4 text-[#E67E22] shrink-0 mt-0.5" />
              <span>
                Submitting this authorized sign-off dispatches municipal emergency resources and opens cooling shelters.
              </span>
            </div>

            <div className="space-y-1.5">
              <label className="block font-semibold text-[#17202A]">
                Tactical Actions to Authorize ({selectedActions.length} selected):
              </label>

              <div className="max-h-36 overflow-y-auto space-y-1 p-2 bg-[#F7F8FA] rounded border border-[#E4E7EC]">
                {actionCards.map((card) => {
                  const isChecked = selectedActions.includes(card.id);
                  return (
                    <div
                      key={card.id}
                      onClick={() => toggleActionSelect(card.id)}
                      className={`p-2 rounded border cursor-pointer flex items-center justify-between ${
                        isChecked ? 'bg-white border-[#1F5E8C] text-[#17202A]' : 'bg-[#F7F8FA] border-[#E4E7EC] text-[#667085]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${
                          isChecked ? 'bg-[#1F5E8C] border-[#1F5E8C] text-white' : 'border-[#CBD5E1]'
                        }`}>
                          {isChecked && <Check className="w-2.5 h-2.5" />}
                        </div>
                        <span className="font-medium text-xs">{card.title}</span>
                      </div>

                      <span className="text-[10px] font-mono text-[#667085]">
                        {card.priority}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#17202A] mb-1">Commander Name</label>
                <input
                  type="text"
                  value={commanderName}
                  onChange={(e) => setCommanderName(e.target.value)}
                  className="w-full bg-white border border-[#E4E7EC] rounded px-2.5 py-1.5 text-[#17202A] focus:outline-none focus:border-[#1F5E8C]"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#17202A] mb-1">Official Position</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-white border border-[#E4E7EC] rounded px-2.5 py-1.5 text-[#17202A] focus:outline-none focus:border-[#1F5E8C]"
                >
                  <option value="Municipal Emergency Director">Municipal Emergency Director</option>
                  <option value="Chief Thermal Resilience Officer">Chief Thermal Resilience Officer</option>
                  <option value="Public Safety Incident Commander">Public Safety Incident Commander</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#17202A] mb-1 flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#667085]" /> Passcode Authorization
              </label>
              <input
                type="password"
                value={authPin}
                onChange={(e) => setAuthPin(e.target.value)}
                className="w-full bg-white border border-[#E4E7EC] rounded px-2.5 py-1.5 font-mono text-[#17202A] focus:outline-none focus:border-[#1F5E8C]"
                required
              />
            </div>

            <div className="pt-2 border-t border-[#E4E7EC] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 bg-[#F7F8FA] hover:bg-[#EBF3FA] text-[#667085] font-medium rounded transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting || selectedActions.length === 0}
                className="px-4 py-1.5 bg-[#1F5E8C] hover:bg-[#16476B] text-white font-medium rounded transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Authorizing...' : 'Confirm & Execute Protocols'}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
