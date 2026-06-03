import React from 'react';
import { Terminal, AtSign, Key, Eye, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import GuavaLogo from '../components/GuavaLogo';

interface LoginViewProps {
  onLogin: (type: 'user' | 'technician') => void;
  onForgotPassword: () => void;
  onBack: () => void;
}

export default function LoginView({ onLogin, onForgotPassword, onBack }: LoginViewProps) {
  const [loginType, setLoginType] = React.useState<'user' | 'technician'>('user');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    onLogin(loginType);
  };

  return (
    <div className="min-h-screen relative bg-white flex items-center justify-center p-6 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <button 
        onClick={onBack}
        className="absolute top-8 left-8 z-50 micro-label text-secondary font-bold hover:text-primary transition-all flex items-center gap-2 group bg-secondary/5 backdrop-blur-md p-3 rounded-none hover:bg-secondary/10 border border-secondary/20"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to Home
      </button>

      {/* Login Side - Centered Card */}
      <div className="bg-surface-container-high text-text-ink flex items-center justify-center p-8 md:p-16 shadow-2xl relative z-10 w-full max-w-xl">
        <div className="w-full max-w-sm">
          <div className="mb-12 text-center md:text-left flex flex-col items-center md:items-start">
            <div className="mb-6">
              <h1 className="text-3xl font-black text-primary leading-none uppercase tracking-tighter">
                IT <span className="text-[#FFA500]">HELP</span> DESK
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <span className="micro-label text-black/60 font-bold uppercase tracking-widest">powered by</span>
                <GuavaLogo size="sm" />
              </div>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Login</h2>
          </div>

          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => setLoginType('user')}
              className={cn(
                "flex-1 py-4 micro-label transition-all",
                loginType === 'user' 
                  ? "bg-primary text-white" 
                  : "bg-transparent text-black font-black hover:bg-zinc-100"
              )}
            >
              User
            </button>
            <button 
              onClick={() => setLoginType('technician')}
              className={cn(
                "flex-1 py-4 micro-label transition-all",
                loginType === 'technician' 
                  ? "bg-secondary text-white" 
                  : "bg-transparent text-black font-black hover:bg-zinc-100"
              )}
            >
              Tech
            </button>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="micro-label text-secondary font-black">
                  Email or Username
                </label>
              </div>
              <input 
                className={cn(
                  "w-full h-14 bg-surface-container-highest px-4 text-base font-bold text-black focus:ring-2 focus:ring-primary/20 transition-all outline-none rounded-none border-none",
                )} 
                placeholder="Email or Username" 
                type="text"
                value={email}
                onChange={handleEmailChange}
                required
              />
              {error && <p className="text-[10px] text-secondary font-bold uppercase tracking-widest">{error}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label className="micro-label text-black font-black">Password</label>
                <button 
                  type="button"
                  onClick={onForgotPassword}
                  className="micro-label text-secondary hover:underline"
                >
                  Forgot Password
                </button>
              </div>
              <input 
                className={cn(
                  "w-full h-14 bg-surface-container-highest px-4 text-base font-bold text-black focus:ring-2 focus:ring-primary/20 transition-all outline-none rounded-none border-none",
                )} 
                placeholder="••••••••••••" 
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                required
              />
            </div>

            <button 
              className={cn(
                "w-full h-16 text-white font-label font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:brightness-110 active:scale-[0.98] mt-4",
                loginType === 'user' ? "bg-primary" : "bg-secondary"
              )} 
              type="submit"
            >
              Log in
            </button>
          </form>


        </div>
      </div>
    </div>
  );
}
