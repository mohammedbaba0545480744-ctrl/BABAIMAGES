
import React, { useState } from 'react';
import { EmailState, GenerationStep } from '../types';

interface SidebarProps {
  state: EmailState;
  onGenerate: (prompt: string) => void;
  onDownload: () => void;
  generationStep: GenerationStep;
}

const Sidebar: React.FC<SidebarProps> = ({ state, onGenerate, onDownload, generationStep }) => {
  const [prompt, setPrompt] = useState("");

  const isGenerating = generationStep !== GenerationStep.IDLE && generationStep !== GenerationStep.COMPLETED && generationStep !== GenerationStep.ERROR;
  const isReady = generationStep === GenerationStep.COMPLETED || (state.heroImageUrl && generationStep === GenerationStep.IDLE);

  return (
    <div className="w-full lg:w-80 bg-white border-r border-gray-100 flex flex-col h-full shadow-2xl z-20">
      <div className="p-8 flex-1 flex flex-col">
        <div className="mb-10">
          <h1 className="text-2xl font-black tracking-tighter text-indigo-600 mb-1">MAILSNAP</h1>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">AI Image Studio</p>
        </div>

        <div className="flex-1 flex flex-col space-y-8">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-700">What are we building?</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. A luxury watch brand black friday sale banner"
              className="w-full p-4 bg-gray-50 border-0 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all min-h-[150px] resize-none shadow-inner"
            />
            <button
              onClick={() => onGenerate(prompt)}
              disabled={!prompt || isGenerating}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-95 ${
                isGenerating 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200'
              }`}
            >
              {isGenerating ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Build Image</span>
                </>
              )}
            </button>
          </div>

          <div className="pt-8 border-t border-gray-100 mt-auto">
            <button
              onClick={onDownload}
              disabled={!isReady || isGenerating}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${
                isReady 
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-100' 
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PNG
            </button>
            <p className="text-[10px] text-center mt-3 text-gray-400 uppercase tracking-widest font-bold">
              {isReady ? 'Ready for export' : 'Waiting for design'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
