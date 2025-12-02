import React, { useState } from 'react';
import { AppStep, FormData, DEFAULT_FORM_DATA, PresentationSchema } from './types';
import { generatePresentationStructure } from './services/geminiService';
import { createPptx } from './services/pptxService';
import { Layout } from 'lucide-react';

// Icons
import { FileText, Settings, Palette, Eye, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

// Components (Inline for simplicity in this file output format, normally separate)
import { ContentStep } from './components/Steps/ContentStep';
import { ContextStep } from './components/Steps/ContextStep';
import { DesignStep } from './components/Steps/DesignStep';
import { ReviewStep } from './components/Steps/ReviewStep';
import { Stepper } from './components/Stepper';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.CONTENT);
  const [formData, setFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [generatedSchema, setGeneratedSchema] = useState<PresentationSchema | null>(null);

  const handleNext = () => {
    if (currentStep < AppStep.REVIEW) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleGenerate();
    }
  };

  const handleBack = () => {
    if (currentStep > AppStep.CONTENT) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const updateForm = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    setCurrentStep(AppStep.GENERATING);
    setIsGenerating(true);
    setError(null);
    setProgressMsg("Analyzing content and structuring slides...");

    try {
      // 1. Generate Structure
      const schema = await generatePresentationStructure(formData);
      setGeneratedSchema(schema);
      
      // 2. Generate PPTX (includes image generation internally)
      await createPptx(schema, formData, (msg) => setProgressMsg(msg));
      
      setCurrentStep(AppStep.COMPLETE);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
      setCurrentStep(AppStep.REVIEW); // Go back to review on error
    } finally {
      setIsGenerating(false);
    }
  };

  const resetApp = () => {
    setFormData(DEFAULT_FORM_DATA);
    setCurrentStep(AppStep.CONTENT);
    setGeneratedSchema(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">SlideGen AI</span>
          </div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Powered by Gemini
          </div>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center justify-start pt-8 pb-20 px-4 sm:px-6">
        <div className="w-full max-w-4xl">
          
          {/* Progress Stepper */}
          <div className="mb-8">
            <Stepper currentStep={currentStep} />
          </div>

          {/* Error Display */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-in fade-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold">Generation Failed</h4>
                <p className="text-sm opacity-90">{error}</p>
              </div>
            </div>
          )}

          {/* Main Content Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[500px] flex flex-col relative">
            
            {/* Step Content */}
            <div className="flex-grow p-6 sm:p-10">
              {currentStep === AppStep.CONTENT && (
                <ContentStep data={formData} onChange={updateForm} />
              )}
              {currentStep === AppStep.CONTEXT && (
                <ContextStep data={formData} onChange={updateForm} />
              )}
              {currentStep === AppStep.DESIGN && (
                <DesignStep data={formData} onChange={updateForm} />
              )}
              {currentStep === AppStep.REVIEW && (
                <ReviewStep data={formData} />
              )}
              
              {currentStep === AppStep.GENERATING && (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Layout className="w-8 h-8 text-blue-600 opacity-50" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Generating Presentation</h3>
                    <p className="text-slate-500">{progressMsg}</p>
                  </div>
                </div>
              )}

              {currentStep === AppStep.COMPLETE && (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-6 animate-in zoom-in-95 duration-300">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">Presentation Ready!</h3>
                  <p className="text-slate-600 max-w-md mx-auto">
                    Your PowerPoint file has been generated and downloaded. 
                    <br/>
                    <span className="text-sm text-slate-400 mt-2 block">
                      Check your browser downloads folder.
                    </span>
                  </p>
                  <button 
                    onClick={resetApp}
                    className="mt-6 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium shadow-lg hover:shadow-xl"
                  >
                    Create Another
                  </button>
                </div>
              )}
            </div>

            {/* Sticky Footer Navigation */}
            {currentStep < AppStep.GENERATING && (
              <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center sticky bottom-0">
                 {currentStep > AppStep.CONTENT ? (
                  <button 
                    onClick={handleBack}
                    className="px-6 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-white hover:text-slate-900 transition-colors font-medium"
                  >
                    Back
                  </button>
                 ) : (
                   <div></div> /* Spacer */
                 )}
                 
                 <button 
                   onClick={handleNext}
                   disabled={currentStep === AppStep.CONTENT && formData.sourceText.length < 10}
                   className="px-8 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all shadow-md hover:shadow-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                 >
                   {currentStep === AppStep.REVIEW ? (
                     <>Generate PPT <Layout className="w-4 h-4" /></>
                   ) : (
                     "Next Step"
                   )}
                 </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;