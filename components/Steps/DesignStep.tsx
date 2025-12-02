import React from 'react';
import { FormData, THEME_COLORS } from '../../types';
import { Check, Image as ImageIcon, MessageSquare } from 'lucide-react';

interface Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

export const DesignStep: React.FC<Props> = ({ data, onChange }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Design & Structure</h2>
        <p className="text-slate-500">Customize the look and feel of your output file.</p>
      </div>

      <div className="space-y-8">
        {/* Colors */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-700">Theme Color</label>
          <div className="flex gap-3">
            {THEME_COLORS.map(color => (
              <button
                key={color.name}
                onClick={() => onChange({ themeColor: color.value })}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-300 ${
                  data.themeColor === color.value ? 'ring-2 ring-offset-2 ring-slate-400' : ''
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              >
                {data.themeColor === color.value && <Check className="w-5 h-5 text-white" />}
              </button>
            ))}
          </div>
        </div>

        {/* Slide Count */}
        <div className="space-y-3 max-w-sm">
          <label className="text-sm font-semibold text-slate-700 flex justify-between">
            <span>Slide Count</span>
            <span className="text-blue-600 font-mono">{data.slideCount} slides</span>
          </label>
          <input 
            type="range" 
            min="3" 
            max="15" 
            step="1"
            value={data.slideCount}
            onChange={(e) => onChange({ slideCount: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-slate-400">
            <span>3</span>
            <span>15</span>
          </div>
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className={`
            flex items-center p-4 border rounded-xl cursor-pointer transition-all
            ${data.useImages ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 hover:bg-slate-50'}
          `}>
            <input 
              type="checkbox" 
              checked={data.useImages} 
              onChange={(e) => onChange({ useImages: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
            />
            <div className="ml-3">
              <span className="block text-sm font-medium text-slate-900 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-blue-600" />
                AI Generated Images
              </span>
              <span className="block text-xs text-slate-500 mt-1">Includes generated illustrations (slower).</span>
            </div>
          </label>

          <label className={`
            flex items-center p-4 border rounded-xl cursor-pointer transition-all
            ${data.includeNotes ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 hover:bg-slate-50'}
          `}>
            <input 
              type="checkbox" 
              checked={data.includeNotes} 
              onChange={(e) => onChange({ includeNotes: e.target.checked })}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
            />
            <div className="ml-3">
              <span className="block text-sm font-medium text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-600" />
                Speaker Notes
              </span>
              <span className="block text-xs text-slate-500 mt-1">Generate script for the presenter.</span>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
};