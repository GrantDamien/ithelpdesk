import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LoginView from './views/LoginView';
import RecoveryView from './views/RecoveryView';
import DashboardView from './views/DashboardView';
import LandingView from './views/LandingView';

type ViewState = 'landing' | 'login' | 'recovery' | 'dashboard';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [userType, setUserType] = useState<'user' | 'technician'>('user');

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingView onStart={() => setView('login')} />
          </motion.div>
        )}
        {view === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginView 
              onLogin={(type) => {
                setUserType(type);
                setView('dashboard');
              }} 
              onForgotPassword={() => setView('recovery')} 
              onBack={() => setView('landing')}
            />
          </motion.div>
        )}
        {view === 'recovery' && (
          <motion.div
            key="recovery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <RecoveryView onBack={() => setView('login')} />
          </motion.div>
        )}
        {view === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <DashboardView 
              userType={userType}
              onLogout={() => setView('login')} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
