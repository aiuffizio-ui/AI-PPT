import React from 'react';
import { FormData } from '../../types';
import { FileText, Users, Palette, Layers, MessageSquare, Image as ImageIcon } from 'lucide-react';

interface Props {
  data: FormData;
}

export const ReviewStep: React.FC<Props> = ({ data }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Review Details</h2>
        <p className="text-slate-500">Ready to generate your PowerPoint? Double check your preferences.</p>
      </div>

      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 space-y-6">
        
        {/* Content Summary */}
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">Source Content</h4>
            <p className="text-sm text-slate-500 line-clamp-2 mt-1 italic">"{data.sourceText.slice(0, 150)}..."</p>
            <p className="text-xs text-slate-400 mt-2 font-mono">Length: {data.sourceText.length} chars</p>
          </div>
        </div>

        <div className="h-px bg-slate-200" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-1">
               <Users className="w-4 h-4" />
               <span className="text-xs uppercase font-medium">Audience</span>
            </div>
            <p className="text-sm font-medium text-slate-800">{data.audience}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-1">
               <MessageSquare className="w-4 h-4" />
               <span className="text-xs uppercase font-medium">Tone</span>
            </div>
            <p className="text-sm font-medium text-slate-800">{data.tone}</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-1">
               <Layers className="w-4 h-4" />
               <span className="text-xs uppercase font-medium">Length</span>
            </div>
            <p className="text-sm font-medium text-slate-800">{data.slideCount} Slides</p>
          </div>
          
           <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-1">
               <Palette className="w-4 h-4" />
               <span className="text-xs uppercase font-medium">Theme</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: data.themeColor }}></div>
              <span className="text-sm font-medium text-slate-800">{data.themeColor}</span>
            </div>
          </div>

           <div className="space-y-1">
            <div className="flex items-center gap-2 text-slate-500 mb-1">
               <ImageIcon className="w-4 h-4" />
               <span className="text-xs uppercase font-medium">Visuals</span>
            </div>
            <p className="text-sm font-medium text-slate-800">
              {data.useImages ? "AI Images Enabled" : "Text Only"}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};