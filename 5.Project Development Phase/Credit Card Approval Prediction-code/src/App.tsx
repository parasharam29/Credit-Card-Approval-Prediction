import { useState } from 'react';
import DashboardTab from './components/DashboardTab';
import EDATab from './components/EDATab';
import ModelArenaTab from './components/ModelArenaTab';
import PredictorTab from './components/PredictorTab';
import { CreditCard, Database, Cpu, Layout, HelpCircle, Zap, Crown, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  return (
    <div className="relative min-h-screen bg-white flex flex-col font-sans text-slate-800 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Dynamic Header & Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#1e2e56] to-[#0f1a36] text-amber-400 shadow-md">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display font-extrabold tracking-tight text-slate-900 text-lg">CreditPredict</span>
              <span className="ml-1.5 inline-block rounded bg-indigo-50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-indigo-700 border border-indigo-200 font-mono">v1.2</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 backdrop-blur">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/50'
              }`}
            >
              <Layout className="w-3.5 h-3.5" /> Overview
            </button>
            <button
              onClick={() => setActiveTab('eda')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'eda'
                  ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/50'
              }`}
            >
              <Database className="w-3.5 h-3.5" /> Exploratory EDA
            </button>
            <button
              onClick={() => setActiveTab('modelArena')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'modelArena'
                  ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/50'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" /> Model Arena
            </button>
            <button
              onClick={() => setActiveTab('predictor')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === 'predictor'
                  ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/50'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" /> Live Predictor
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container Stage */}
      <main className="relative z-10 flex-1 mx-auto w-full max-w-7xl px-6 py-10">
        {/* Render Active Tab Component */}
        {activeTab === 'dashboard' && <DashboardTab onNavigate={setActiveTab} />}
        {activeTab === 'eda' && <EDATab />}
        {activeTab === 'modelArena' && <ModelArenaTab />}
        {activeTab === 'predictor' && <PredictorTab />}
      </main>

      {/* Responsive Bottom Navigation Bar for Mobile screens */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 px-4 py-2 flex justify-around items-center shadow-lg">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-0.5 p-1 cursor-pointer ${activeTab === 'dashboard' ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}
        >
          <Layout className="w-5 h-5" />
          <span className="text-[9px] font-semibold">Overview</span>
        </button>
        <button
          onClick={() => setActiveTab('eda')}
          className={`flex flex-col items-center gap-0.5 p-1 cursor-pointer ${activeTab === 'eda' ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}
        >
          <Database className="w-5 h-5" />
          <span className="text-[9px] font-semibold">EDA</span>
        </button>
        <button
          onClick={() => setActiveTab('modelArena')}
          className={`flex flex-col items-center gap-0.5 p-1 cursor-pointer ${activeTab === 'modelArena' ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}
        >
          <Cpu className="w-5 h-5" />
          <span className="text-[9px] font-semibold">Arena</span>
        </button>
        <button
          onClick={() => setActiveTab('predictor')}
          className={`flex flex-col items-center gap-0.5 p-1 cursor-pointer ${activeTab === 'predictor' ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}
        >
          <CreditCard className="w-5 h-5" />
          <span className="text-[9px] font-semibold">Predictor</span>
        </button>
      </div>

      {/* Persistent App Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 text-slate-500 py-8 text-center text-xs pb-20 md:pb-8 mt-12">
        <div className="mx-auto max-w-7xl px-6 space-y-2">
          <p className="font-semibold text-slate-800">CreditPredict ML Underwriting & Analytics System</p>
          <p className="text-[10px] opacity-70">Built with React, Vite, Tailwind CSS, Recharts, and Scikit-Learn.</p>
        </div>
      </footer>
    </div>
  );
}
