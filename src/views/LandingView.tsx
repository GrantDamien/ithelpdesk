import React from 'react';
import { ArrowRight, Shield, Zap, Globe, Cpu } from 'lucide-react';
import GuavaLogo from '../components/GuavaLogo';

interface LandingViewProps {
  onStart: () => void;
}

export default function LandingView({ onStart }: LandingViewProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px]" />

      <div className="z-10 text-center max-w-4xl flex flex-col items-center">
        <div className="mb-12 text-center">
          <h1 className="massive-title text-primary">
            IT<br />
            <span className="text-[#FFA500]">HELP</span> <span className="text-secondary">DESK</span>
          </h1>
        </div>
        <div className="flex flex-col items-center gap-2 mb-12 opacity-90">
          <span className="micro-label text-black/85 font-bold tracking-[0.3em]">Powered by</span>
          <GuavaLogo size="md" />
        </div>
        
        <div className="flex justify-center">
          <button 
            onClick={onStart}
            className="h-20 px-16 bg-primary text-white font-label font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:brightness-110 active:scale-[0.98] flex items-center justify-center gap-4"
          >
            Start Session
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

    </div>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-primary opacity-70">{icon}</div>
      <span className="micro-label text-black font-bold">{label}</span>
    </div>
  );
}
