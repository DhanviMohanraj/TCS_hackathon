import React, { useState } from 'react';
import { Zone } from '../types/heatwave';
import { Send, FileText, HelpCircle } from 'lucide-react';

interface AiExplanationSectionProps {
  selectedZone: Zone;
}

export const AiExplanationSection: React.FC<AiExplanationSectionProps> = ({ selectedZone }) => {
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'ai'; text: string; time: string }[]>([
    {
      sender: 'ai',
      text: `Diagnostic model analysis ready for ${selectedZone.name} (${selectedZone.code}). Primary driver: ${selectedZone.aiExplanation.primaryDriver}`,
      time: 'Just now'
    }
  ]);

  const presetPrompts = [
    `Why is ${selectedZone.code} assigned a Danger Index of ${selectedZone.heatDangerIndex}?`,
    `Project hospital ER admission rate if cooling shelter access is delayed by 3 hours.`,
    `Recommend optimal bus hydration unit locations for ${selectedZone.name}.`
  ];

  const handleSendPrompt = (promptText?: string) => {
    const textToSend = promptText || customPrompt;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMsg]);
    setCustomPrompt('');

    setTimeout(() => {
      let aiReply = '';
      if (textToSend.includes('Danger Index')) {
        aiReply = `Diagnostic Rationale: Danger Index (${selectedZone.heatDangerIndex}/100) reflects the compound risk of surface temperature (${selectedZone.temperature}°C), senior demography (${selectedZone.elderlyPercentage}%), and AC coverage deficit (${(100 - selectedZone.acAccess).toFixed(1)}%).`;
      } else if (textToSend.includes('ER admission')) {
        aiReply = `Impact Model: Delaying shelter access by 3 hours is projected to increase severe heat illness ER admissions by +38% in ${selectedZone.name}. Immediate shelter opening recommended.`;
      } else {
        aiReply = `Tactical Recommendation for ${selectedZone.name}: Dispatch 4 mobile cooling buses to main transit stops, initiate senior telephone welfare checks, and request 10% commercial grid load shedding.`;
      }

      setChatHistory(prev => [
        ...prev,
        { sender: 'ai', text: aiReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    }, 600);
  };

  return (
    <div className="civic-card p-5 flex flex-col gap-4">
      
      {/* Section Title */}
      <div className="flex items-center justify-between pb-3 border-b border-[#E4E7EC]">
        <div>
          <h3 className="text-base font-semibold text-[#17202A] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#1F5E8C]" />
            Causal Heat Intelligence & Diagnostic Rationale
          </h3>
          <p className="text-xs text-[#667085]">Evidence summary generated for {selectedZone.name}</p>
        </div>

        <span className="text-[11px] font-mono text-[#667085] bg-[#F7F8FA] px-2 py-0.5 rounded border border-[#E4E7EC]">
          Confidence Score: {selectedZone.aiExplanation.confidenceScore}%
        </span>
      </div>

      {/* Rationale Summary */}
      <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-3.5 text-xs text-[#17202A] leading-relaxed">
        <strong>Executive Summary:</strong> {selectedZone.aiExplanation.summary}
      </div>

      {/* 4 Structured Diagnostic Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        
        {/* Pillar 1 */}
        <div className="bg-white border border-[#E4E7EC] rounded-md p-3">
          <span className="text-[11px] font-semibold text-[#667085] block uppercase tracking-wider">
            Primary Thermal Driver
          </span>
          <p className="text-[#17202A] mt-1.5 leading-snug">{selectedZone.aiExplanation.primaryDriver}</p>
        </div>

        {/* Pillar 2 */}
        <div className="bg-white border border-[#E4E7EC] rounded-md p-3">
          <span className="text-[11px] font-semibold text-[#667085] block uppercase tracking-wider">
            Demographic Impact
          </span>
          <p className="text-[#17202A] mt-1.5 leading-snug">{selectedZone.aiExplanation.demographicImpact}</p>
        </div>

        {/* Pillar 3 */}
        <div className="bg-white border border-[#E4E7EC] rounded-md p-3">
          <span className="text-[11px] font-semibold text-[#667085] block uppercase tracking-wider">
            Infrastructure & Grid Risk
          </span>
          <p className="text-[#17202A] mt-1.5 leading-snug">{selectedZone.aiExplanation.infrastructureRisk}</p>
        </div>

        {/* Pillar 4 */}
        <div className="bg-[#F2F9F4] border border-[#3A8F5C]/30 rounded-md p-3">
          <span className="text-[11px] font-semibold text-[#3A8F5C] block uppercase tracking-wider">
            Recommended Action
          </span>
          <p className="text-[#17202A] mt-1.5 font-medium leading-snug">{selectedZone.aiExplanation.recommendedIntervention}</p>
        </div>

      </div>

      {/* Tactical Query Sandbox */}
      <div className="bg-[#F7F8FA] border border-[#E4E7EC] rounded-md p-3.5 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs text-[#17202A] font-medium">
          <span className="flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#1F5E8C]" /> Decision Query Sandbox
          </span>
          <span className="text-[10px] text-[#667085] font-mono">Select preset query or type question</span>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {presetPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendPrompt(prompt)}
              className="text-[11px] bg-white hover:bg-[#EBF3FA] text-[#667085] hover:text-[#1F5E8C] px-2.5 py-1 rounded border border-[#E4E7EC] transition-colors text-left"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* History */}
        <div className="max-h-24 overflow-y-auto space-y-1.5 p-2 bg-white rounded border border-[#E4E7EC] text-xs">
          {chatHistory.map((msg, index) => (
            <div
              key={index}
              className={`p-2 rounded ${
                msg.sender === 'ai' ? 'bg-[#F7F8FA] text-[#17202A]' : 'bg-[#EBF3FA] text-[#1F5E8C] font-medium text-right'
              }`}
            >
              <div className="flex items-center justify-between text-[9px] text-[#667085] mb-0.5 font-mono">
                <span>{msg.sender === 'ai' ? 'ANALYTICS ENGINE' : 'COMMISSIONER'}</span>
                <span>{msg.time}</span>
              </div>
              <p>{msg.text}</p>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 mt-1">
          <input
            type="text"
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendPrompt()}
            placeholder={`Ask decision support query for ${selectedZone.name}...`}
            className="flex-1 bg-white text-xs text-[#17202A] placeholder-[#667085] rounded px-3 py-1.5 border border-[#E4E7EC] focus:outline-none focus:border-[#1F5E8C]"
          />
          <button
            onClick={() => handleSendPrompt()}
            className="bg-[#1F5E8C] hover:bg-[#16476B] text-white p-1.5 rounded transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </div>
  );
};
