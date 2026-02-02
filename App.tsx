
import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import EmailPreview from './components/EmailPreview';
import { EmailState, GenerationStep } from './types';
import { generateEmailContent, generateHeroImage } from './services/geminiService';

const exportAsImage = async (element: HTMLElement, fileName: string) => {
  try {
    if (!(window as any).htmlToImage) {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html-to-image/1.11.11/html-to-image.min.js';
      document.head.appendChild(script);
      await new Promise((resolve) => { script.onload = resolve; });
    }

    const { toPng } = (window as any).htmlToImage;
    // We add a small delay to ensure images are fully rendered
    await new Promise(r => setTimeout(r, 500));
    const dataUrl = await toPng(element, { 
      quality: 1, 
      pixelRatio: 3,
      backgroundColor: '#ffffff'
    });
    
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error('Failed to export image', err);
    alert('Export failed. Please try again.');
  }
};

const App: React.FC = () => {
  const [emailState, setEmailState] = useState<EmailState>({
    subject: "Your Design Awaits",
    headline: "Welcome to MailSnap",
    body: "Enter a prompt on the left to generate a professional marketing image instantly.",
    buttonText: "Get Started",
    buttonColor: "#4f46e5",
    backgroundColor: "#ffffff",
    textColor: "#1f2937",
    heroImageUrl: "",
    footerText: "© 2024 MailSnap Studio. AI Generated Design."
  });

  const [step, setStep] = useState<GenerationStep>(GenerationStep.IDLE);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (prompt: string) => {
    try {
      setStep(GenerationStep.GENERATING_TEXT);
      const content = await generateEmailContent(prompt);
      
      setEmailState(prev => ({
        ...prev,
        subject: content.subject || prev.subject,
        headline: content.headline || prev.headline,
        body: content.body || prev.body,
        buttonText: content.buttonText || prev.buttonText,
        footerText: content.footerText || prev.footerText,
        buttonColor: (content as any).suggestedButtonColor || prev.buttonColor,
        backgroundColor: (content as any).suggestedBackgroundColor || prev.backgroundColor,
      }));

      setStep(GenerationStep.GENERATING_IMAGE);
      const imageUrl = await generateHeroImage((content as any).imagePrompt || prompt);
      
      setEmailState(prev => ({
        ...prev,
        heroImageUrl: imageUrl
      }));

      setStep(GenerationStep.COMPLETED);
    } catch (error) {
      console.error("Generation Error:", error);
      setStep(GenerationStep.ERROR);
    }
  };

  const handleDownload = () => {
    if (previewRef.current) {
      const name = emailState.headline.replace(/\s+/g, '_').toLowerCase().substring(0, 15) || 'design';
      exportAsImage(previewRef.current, `mailsnap_${name}`);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar 
        state={emailState} 
        onGenerate={handleGenerate}
        onDownload={handleDownload}
        generationStep={step}
      />
      
      <main className="flex-1 overflow-y-auto flex flex-col items-center justify-center p-6 lg:p-12 relative">
        <div className="w-full max-w-[700px] transform scale-90 lg:scale-100 transition-all duration-700 ease-out">
          <EmailPreview state={emailState} previewRef={previewRef} />
        </div>
        
        {step === GenerationStep.IDLE && !emailState.heroImageUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50/80 backdrop-blur-sm z-10">
            <div className="text-center space-y-4 max-w-sm">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800">Ready to design?</h2>
              <p className="text-gray-500 text-sm">Describe the email or marketing banner you need, and I'll build it for you.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
