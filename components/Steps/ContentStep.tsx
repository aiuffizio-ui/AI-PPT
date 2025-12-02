import React, { useRef } from 'react';
import { FormData } from '../../types';
import { Upload, FileType } from 'lucide-react';

interface Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

export const ContentStep: React.FC<Props> = ({ data, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (text) {
        onChange({ sourceText: text });
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Add Your Content</h2>
        <p className="text-slate-500">Upload a text file or paste your notes directly. The AI will structure this into slides.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Text Area */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Paste Content / Notes
          </label>
          <textarea
            value={data.sourceText}
            onChange={(e) => onChange({ sourceText: e.target.value })}
            placeholder="e.g., Meeting notes, report summary, blog post content..."
            className="w-full h-64 p-4 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 bg-slate-50 transition-all resize-none text-slate-700 placeholder:text-slate-400"
          />
        </div>

        {/* File Upload Trigger */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-4">
            <span className="h-px bg-slate-200 flex-grow"></span>
            <span className="text-xs text-slate-400 font-medium uppercase">OR UPLOAD FILE</span>
            <span className="h-px bg-slate-200 flex-grow"></span>
          </div>
          
          <div className="mt-4 flex justify-center">
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".txt,.md,.json,.csv"
              onChange={handleFileUpload}
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm group"
            >
              <Upload className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
              <span>Import .txt or .md</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};