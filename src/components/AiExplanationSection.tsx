import React, { useState } from 'react';
import { Zone } from '../types/heatwave';
import { Brain, Cpu, MessageSquare, Send, Sparkles, AlertCircle, ShieldCheck, ArrowRight, Lightbulb } from 'lucide-react';

interface AiExplanationSectionProps {
  selectedZone: Zone;
}

export const AiExplanationSection: React.FC<AiExplanationSectionProps> = ({ selectedZone }) => {
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'ai'; text: string; time: string }[]>([
    {
      sender: 'ai',
      text: `ThermalGuard Neural Diagnostic initialized for ${selectedZone.name}. Primary drivers: ${selectedZone.aiExplanation.primaryDriver}`,
      time: 'Just now'
    }
  ]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const presetPrompts = [
    `Why does ${selectedZone.code} have a Danger Index of ${selectedZone.heatDangerIndex}?`,
    `Estimate casualty risk if cooling centers remain unavailable for 4 hours.`,
    `What is the optimal mobile bus deployment for ${selectedZone.name}?`
  ];

  const handleSendPrompt = (promptText?: string) => {
    const textToSend = promptText || customPrompt;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMsg]);
    setCustomPrompt('');
    setIsSimulating(true);

    setTimeout(() => {
      let aiReply = '';
      if (textToSend.includes('Danger Index')) {
        aiReply = `AI Analysis: The high Danger Index (${selectedZone.heatDangerIndex}) in ${selectedZone.name} is caused by a synergistic risk multiplier—high surface temperature (${selectedZone.temperature}°C), ${selectedZone.elderlyPercentage}% senior residents, and a ${ (100 - selectedZone.acAccess).toFixed(1) }% AC coverage deficit.`;
      } else if (textToSend.includes('casualty risk')) {
        aiReply = `Simulation Result: Delaying cooling center access by 4h increases severe heat illness hospitalizations in ${selectedZone.name} by +42%. Emergency shelter opening recommended immediately.`;
      } else {
        aiReply = `Tactical AI Recommendation for ${selectedZone.name}: Dispatch 4 high-capacity mobile cooling buses to public plazas, initiate targeted elderly welfare phone calls, and shed non-essential commercial grid loads by 12%.`;
      }

      setChatHistory(prev => [
        ...prev,
        { sender: 'ai', text: aiReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
      setIsSimulating(false);
    }, 900);
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-slate-800 shadow-2xl flex flex-col gap-4">
      
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/30 flex items-center justify-center text-fuchsia-400">
            <Brain className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              AI Diagnostic & Neural Heat Explanation Engine
              <span className="text-[10px] font-mono-code bg-fuchsia-950/80 text-fuchsia-300 px-2 py-0.5 rounded border border-fuchsia-700/50 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-fuchsia-400" /> LLM-V4 ACTIVE ({selectedZone.aiExplanation.confidenceScore}% Confidence)
              </span>
            </h3>
            <p className="text-xs text-slate-400">Causal root-cause analysis generated for {selectedZone.name}</p>
          </div>
        </div>
      </div>

      {/* Main Rationale Summary Banner */}
      <div className="bg-slate-900/90 border border-fuchsia-900/30 rounded-xl p-4 shadow-inner relative overflow-hidden">
        <div className="flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Zone Diagnostic Summary</h4>
            <p className="text-xs text-slate-200 mt-1 leading-relaxed">{selectedZone.aiExplanation.summary}</p>
          </div>
        </div>
      </div>

      {/* 4 Structured Diagnostic Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        
        {/* Pillar 1: Thermal Physics Driver */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1">
              <Cpu className="w-3 h-3 text-rose-400" /> Primary Thermal Driver
            </span>
            <p className="text-xs text-slate-300 mt-2 leading-snug">{selectedZone.aiExplanation.primaryDriver}</p>
          </div>
        </div>

        {/* Pillar 2: Demographic Vulnerability */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 text-cyan-400" /> Demographic Impact
            </span>
            <p className="text-xs text-slate-300 mt-2 leading-snug">{selectedZone.aiExplanation.demographicImpact}</p>
          </div>
        </div>

        {/* Pillar 3: Infrastructure Risk */}
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-amber-400" /> Grid & Infra Bottleneck
            </span>
            <p className="text-xs text-slate-300 mt-2 leading-snug">{selectedZone.aiExplanation.infrastructureRisk}</p>
          </div>
        </div>

        {/* Pillar 4: Recommended Intervention */}
        <div className="bg-slate-900/70 border border-emerald-900/30 rounded-xl p-3.5 flex flex-col justify-between bg-emerald-950/10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <ArrowRight className="w-3 h-3 text-emerald-400" /> Recommended Action
            </span>
            <p className="text-xs text-emerald-200 mt-2 font-medium leading-snug">{selectedZone.aiExplanation.recommendedIntervention}</p>
          </div>
        </div>

      </div>

      {/* Interactive AI Chat & Simulation Prompt Box */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" /> Ask ThermalGuard AI (Live Tactical Sandbox)
          </span>
          <span className="text-[10px] text-slate-500 font-mono-code">Select preset or ask custom question</span>
        </div>

        {/* Preset Prompt Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {presetPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendPrompt(prompt)}
              className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 px-2.5 py-1 rounded-lg border border-slate-800 transition-colors text-left truncate max-w-full"
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Chat History Snippet */}
        <div className="max-h-28 overflow-y-auto space-y-1.5 p-2 bg-slate-900/60 rounded-lg border border-slate-800/80 text-xs">
          {chatHistory.map((msg, index) => (
            <div
              key={index}
              className={`p-2 rounded-lg ${
                msg.sender === 'ai'
                  ? 'bg-slate-900 border border-slate-700/60 text-slate-200'
                  : 'bg-rose-950/40 border border-rose-800/40 text-rose-200 ml-6 text-right'
              }`}
            >
              <div className="flex items-center justify-between text-[9px] text-slate-400 mb-0.5">
                <span className="font-bold">{msg.sender === 'ai' ? '🤖 THERMALGUARD AI' : '👤 COMMANDER'}</span>
                <span>{msg.time}</span>
              </div>
              <p className="leading-snug">{msg.text}</p>
            </div>
          ))}
          {isSimulating && (
            <div className="text-[10px] text-fuchsia-400 font-mono-code flex items-center gap-1.5 p-1 animate-pulse">
              <Sparkles className="w-3 h-3 animate-spin" /> Neural Model Processing Tactical Rationale...
            </div>
          )}
        </div>

        {/* Input Box */}
        <div className="flex items-center gap-2 mt-1">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
            placeholder={`Ask AI tactical question for ${selectedZone.name}...`}
            className="flex-1 bg-slate-900 text-xs text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-fuchsia-500"
          />
          <button
            onClick={() => handleSendPrompt()}
            className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white p-2 rounded-lg shadow-md transition-colors flex items-center justify-center"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
