import React from 'react';
import { AppStep } from '../types';
import { FileText, Settings, Palette, Eye, Check } from 'lucide-react';

interface StepperProps {
  currentStep: AppStep;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep }) => {
  const steps = [
    { label: 'Content', icon: FileText, step: AppStep.CONTENT },
    { label: 'Context', icon: Settings, step: AppStep.CONTEXT },
    { label: 'Design', icon: Palette, step: AppStep.DESIGN },
    { label: 'Review', icon: Eye, step: AppStep.REVIEW },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between relative">
        {/* Connector Line */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10 rounded-full"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-500 ease-in-out rounded-full"
          style={{ width: `${Math.min((currentStep / (steps.length - 1)) * 100, 100)}%` }}
        ></div>

        {steps.map((s, index) => {
          const isActive = currentStep >= s.step;
          const isCompleted = currentStep > s.step;
          const isCurrent = currentStep === s.step;

          return (
            <div key={index} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
              <div 
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isActive ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-300 text-slate-400'}
                  ${isCurrent ? 'scale-110 ring-4 ring-blue-100' : ''}
                `}
              >
                {isCompleted ? <Check className="w-5 h-5" /> : <s.icon className="w-5 h-5" />}
              </div>
              <span className={`text-xs font-semibold uppercase tracking-wider ${isActive ? 'text-blue-700' : 'text-slate-400'}`}>
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};