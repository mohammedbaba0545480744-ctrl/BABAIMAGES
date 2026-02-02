
import React from 'react';
import { EmailState } from '../types';

interface EmailPreviewProps {
  state: EmailState;
  previewRef: React.RefObject<HTMLDivElement>;
}

const EmailPreview: React.FC<EmailPreviewProps> = ({ state, previewRef }) => {
  return (
    <div className="w-full flex justify-center">
      <div
        ref={previewRef}
        id="email-capture-area"
        style={{ backgroundColor: state.backgroundColor }}
        className="w-full max-w-[600px] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.2)] rounded-2xl overflow-hidden flex flex-col border border-gray-100"
      >
        {/* Brand Header */}
        <div className="py-8 px-6 flex justify-center bg-white">
          <div className="font-black text-xl tracking-tighter text-gray-900">
            YOUR<span className="text-indigo-600">BRAND</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative aspect-[16/9] bg-gray-50 overflow-hidden">
          {state.heroImageUrl ? (
            <img 
              src={state.heroImageUrl} 
              alt="Hero" 
              className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
               <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 animate-pulse" />
            </div>
          )}
        </div>

        {/* Copy Section */}
        <div className="p-12 flex flex-col items-center text-center space-y-8">
          <div className="space-y-4">
            <h1 
              className="text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight" 
              style={{ color: state.textColor }}
            >
              {state.headline}
            </h1>
            
            <p 
              className="text-lg leading-relaxed opacity-80 max-w-md mx-auto"
              style={{ color: state.textColor }}
            >
              {state.body}
            </p>
          </div>

          <button
            style={{ backgroundColor: state.buttonColor }}
            className="px-10 py-5 rounded-full font-bold text-white shadow-2xl hover:opacity-95 transition-all"
          >
            {state.buttonText}
          </button>
        </div>

        {/* Minimal Footer */}
        <div 
          className="mt-4 pb-12 pt-6 px-12 text-center"
          style={{ color: state.textColor, opacity: 0.4 }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
            {state.footerText}
          </p>
          <div className="flex justify-center gap-4 mt-4">
             <div className="w-1.5 h-1.5 rounded-full bg-current" />
             <div className="w-1.5 h-1.5 rounded-full bg-current" />
             <div className="w-1.5 h-1.5 rounded-full bg-current" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPreview;
