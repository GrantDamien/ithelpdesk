import React, { useState } from 'react';
import { Mail, ArrowLeft, Shield, CheckCircle2, Lock } from 'lucide-react';

interface RecoveryViewProps {
  onBack: () => void;
}

export default function RecoveryView({ onBack }: RecoveryViewProps) {
  const [step, setStep] = useState<'email' | 'success' | 'new-password'>('email');
  const [email, setEmail] = useState('');

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    // Simulate email delay
    setTimeout(() => {
      setStep('new-password');
    }, 2000);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    onBack();
  };

  return (
    <div className="min-h-screen relative bg-white text-on-surface font-body flex flex-col items-center justify-center p-6">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 z-50 micro-label text-secondary font-bold hover:text-primary transition-all flex items-center gap-2 group bg-secondary/5 backdrop-blur-md p-3 rounded-none hover:bg-secondary/10 border border-secondary/20"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Login
      </button>

      <div className="w-full max-w-lg bg-surface-container-high text-text-ink p-12 shadow-2xl">
        
        {step === 'email' && (
          <>
            <div className="mb-10">
              <div className="micro-label text-primary mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary"></span>
                IDENTITY_VERIFICATION
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight uppercase text-secondary">Reset Password</h1>
              <p className="mt-2 text-black text-sm uppercase tracking-widest font-black">
                Enter your registered email to receive a recovery link.
              </p>
            </div>

            <form className="space-y-8" onSubmit={handleSendLink}>
              <div className="space-y-3">
                <label className="micro-label text-black font-black block" htmlFor="email">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-800 group-focus-within:text-text-ink transition-colors" />
                  <input 
                    className="w-full h-14 bg-transparent border-2 border-surface-container-highest pl-12 pr-4 text-base font-bold text-black focus:border-text-ink transition-all outline-none rounded-none" 
                    id="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com" 
                    type="email" 
                    required
                  />
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  type="submit"
                  className="w-full h-16 bg-secondary text-white font-label font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
                >
                  Send Recovery Link
                </button>
              </div>
            </form>
          </>
        )}

        {step === 'success' && (
          <div className="py-20 text-center space-y-6">
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-primary/20 flex items-center justify-center rounded-full animate-pulse">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-tight">Email Dispatched</h2>
              <p className="mt-2 text-black text-sm font-bold">We've sent a recovery link to your inbox. Redirecting to reset portal...</p>
            </div>
          </div>
        )}

        {step === 'new-password' && (
          <>
            <div className="mb-10">
              <div className="micro-label text-primary mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary"></span>
                SECURITY_UPDATE
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight uppercase text-secondary">New Credentials</h1>
              <p className="mt-2 text-black text-sm uppercase tracking-widest font-black">
                Establish your new access credentials.
              </p>
            </div>

            <form className="space-y-8" onSubmit={handleReset}>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="micro-label text-black font-black block" htmlFor="new_password">
                    New Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black group-focus-within:text-text-ink transition-colors" />
                    <input 
                      className="w-full h-14 bg-transparent border-2 border-surface-container-highest pl-12 pr-4 text-base font-body focus:border-text-ink transition-all outline-none rounded-none" 
                      id="new_password" 
                      placeholder="••••••••••••" 
                      type="password" 
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="micro-label text-black font-black block" htmlFor="confirm_password">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black group-focus-within:text-text-ink transition-colors" />
                    <input 
                      className="w-full h-14 bg-transparent border-2 border-surface-container-highest pl-12 pr-4 text-base font-body focus:border-text-ink transition-all outline-none rounded-none" 
                      id="confirm_password" 
                      placeholder="••••••••••••" 
                      type="password" 
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button 
                  type="submit"
                  className="w-full h-16 bg-primary text-white font-label font-bold uppercase tracking-widest text-sm transition-all duration-300 hover:brightness-110 active:scale-[0.98]"
                >
                  Update & Proceed
                </button>
              </div>
            </form>
          </>
        )}

        <div className="mt-12 pt-6 border-t border-surface-container-highest flex justify-between micro-label text-black font-black">
          <span>SECURE_SESSION: ACTIVE</span>
          <Shield className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
}
