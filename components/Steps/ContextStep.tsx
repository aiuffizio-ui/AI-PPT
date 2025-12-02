import React from 'react';
import { FormData } from '../../types';

interface Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

export const ContextStep: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Define Context</h2>
        <p className="text-slate-500">Help the AI understand who this presentation is for and how it should sound.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Purpose */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Presentation Purpose</label>
          <select 
            value={data.purpose}
            onChange={(e) => onChange({ purpose: e.target.value })}
            className="w-full p-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
          >
            <option value="Informative">Informative (Teach/Explain)</option>
            <option value="Persuasive">Persuasive (Sell/Convince)</option>
            <option value="Inspiring">Inspiring (Motivate)</option>
            <option value="Status Report">Status Report (Update)</option>
          </select>
          <p className="text-xs text-slate-400">Determines the structure of arguments.</p>
        </div>

        {/* Audience */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Target Audience</label>
          <input 
            type="text" 
            value={data.audience}
            onChange={(e) => onChange({ audience: e.target.value })}
            placeholder="e.g. Executives, Students, Clients..."
            className="w-full p-3 rounded-lg border border-slate-200 bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Tone */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Tone of Voice</label>
          <div className="flex gap-2 flex-wrap">
            {['Professional', 'Casual', 'Energetic', 'Serious', 'Witty'].map(t => (
              <button
                key={t}
                onClick={() => onChange({ tone: t })}
                className={`px-3 py-1.5 rounded-full text-sm border transition-all ${
                  data.tone === t 
                    ? 'bg-blue-50 border-blue-500 text-blue-700 font-medium' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};