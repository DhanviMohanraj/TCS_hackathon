import React, { useState } from 'react';
import { ShieldAlert, ShieldCheck, X, Check, Lock, AlertTriangle, FileText, UserCheck } from 'lucide-react';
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
      }, 1500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      
      <div className="glass-panel-alert w-full max-w-xl rounded-2xl overflow-hidden border border-rose-500/40 shadow-2xl relative">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 px-6 py-4 border-b border-rose-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-600/20 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white tracking-tight">
                HUMAN-IN-THE-LOOP AUTHORIZATION
              </h3>
              <p className="text-xs text-rose-300 font-mono-code">
                Command Sign-Off Required for Emergency Interventions
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {isApprovedSuccess ? (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 animate-bounce">
              <ShieldCheck className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-white">EMERGENCY PROTOCOL AUTHORIZED</h4>
            <p className="text-xs text-emerald-300 font-mono-code max-w-md">
              Official sign-off logged by {commanderName} ({role}). {selectedActions.length} response cards dispatched to field units.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
            
            {/* Warning Banner */}
            <div className="bg-rose-950/60 border border-rose-800/50 rounded-xl p-3 flex items-start gap-2.5 text-rose-200">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>
                <strong>Authorized Official Notice:</strong> Submitting this sign-off triggers municipal emergency dispatch, opens cooling shelters, and alerts emergency response teams.
              </span>
            </div>

            {/* Action Cards Selection Checklist */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                Select Tactical Actions to Authorize ({selectedActions.length} of {actionCards.length} selected):
              </label>

              <div className="max-h-40 overflow-y-auto space-y-1.5 p-2 bg-slate-950/60 rounded-xl border border-slate-800">
                {actionCards.map((card) => {
                  const isChecked = selectedActions.includes(card.id);
                  return (
                    <div
                      key={card.id}
                      onClick={() => toggleActionSelect(card.id)}
                      className={`p-2 rounded-lg border cursor-pointer flex items-center justify-between transition-colors ${
                        isChecked
                          ? 'bg-rose-950/40 border-rose-700/60 text-slate-100'
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isChecked ? 'bg-rose-600 border-rose-400 text-white' : 'border-slate-600'
                        }`}>
                          {isChecked && <Check className="w-3 h-3" />}
                        </div>
                        <div>
                          <div className="font-bold text-xs">{card.title}</div>
                          <div className="text-[10px] text-slate-400 font-mono-code">{card.zoneName}</div>
                        </div>
                      </div>

                      <span className="text-[10px] font-mono-code text-rose-400 bg-rose-950/80 px-2 py-0.5 rounded border border-rose-800/40">
                        {card.priority}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Commander Credentials Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Authorized Commander Name</label>
                <input
                  type="text"
                  value={commanderName}
                  onChange={(e) => setCommanderName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:ring-1 focus:ring-rose-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Official Position / Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-medium focus:ring-1 focus:ring-rose-500 focus:outline-none"
                >
                  <option value="Municipal Emergency Director">Municipal Emergency Director</option>
                  <option value="Chief Thermal Resilience Officer">Chief Thermal Resilience Officer</option>
                  <option value="Public Safety Incident Commander">Public Safety Incident Commander</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Lock className="w-3 h-3 text-amber-400" /> Security Authorization Passcode
              </label>
              <input
                type="password"
                value={authPin}
                onChange={(e) => setAuthPin(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 font-mono-code text-amber-300 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                required
              />
            </div>

            {/* Footer Submit Button */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl transition-colors"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting || selectedActions.length === 0}
                className="px-5 py-2.5 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold rounded-xl shadow-lg shadow-rose-950/60 border border-rose-400/40 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>AUTHORIZING & DISPATCHING...</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4 text-yellow-200" />
                    <span>CONFIRM & EXECUTE PROTOCOLS</span>
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
