import { useState, FormEvent } from 'react';
import { evaluateApplicant } from '../utils/mlEngine';
import { ApplicantProfile, PredictionResult } from '../types';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Cpu, 
  RefreshCw, 
  Landmark, 
  Briefcase, 
  HelpCircle, 
  User, 
  Info,
  Crown,
  Zap,
  Lock,
  DollarSign,
  Percent,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  ArrowRight,
  Wallet,
  Coins,
  FileText,
  TrendingDown,
  Scale,
  Activity,
  ChevronRight,
  Sparkle
} from 'lucide-react';

export default function PredictorTab() {
  const [modelType, setModelType] = useState<'lr' | 'dt' | 'rf'>('rf');
  const [loading, setLoading] = useState<boolean>(false);
  const [pipelineStep, setPipelineStep] = useState<string>('');
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [issuedCard, setIssuedCard] = useState<boolean>(false);
  const [showDossierDetails, setShowDossierDetails] = useState<boolean>(true);

  // Form states
  const [profile, setProfile] = useState<ApplicantProfile>({
    gender: 'F',
    ownCar: 'N',
    ownRealty: 'Y',
    children: 0,
    income: 55000,
    incomeType: 'Working',
    education: 'Secondary / secondary special',
    familyStatus: 'Married',
    housingType: 'House / apartment',
    ageYears: 35,
    employedYears: 6,
    occupation: 'Laborers',
    familyMembers: 2
  });

  const getCardDetails = () => {
    if (!result?.approved) return null;
    if (profile.income >= 150000) {
      return {
        name: "Obsidian Infinite",
        bgImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=400",
        icon: Crown,
        themeColor: "text-amber-400",
        badgeBg: "bg-stone-950 border-amber-500/20 text-amber-400",
        cardNum: "•••• •••• •••• 0001",
        textColor: "text-amber-400",
        accentGradient: "from-stone-900 to-black border-amber-500/40"
      };
    } else if (profile.income >= 85000) {
      return {
        name: "Amber Gold Executive",
        bgImage: "https://images.unsplash.com/photo-1618005198143-e528346d9a59?auto=format&fit=crop&q=80&w=400",
        icon: Zap,
        themeColor: "text-amber-100",
        badgeBg: "bg-amber-950/20 border-amber-550 text-amber-400",
        cardNum: "•••• •••• •••• 9924",
        textColor: "text-amber-300",
        accentGradient: "from-amber-950/80 to-stone-900 border-amber-500/30"
      };
    } else if (profile.income >= 45000) {
      return {
        name: "Cobalt Premium",
        bgImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400",
        icon: TrendingUp,
        themeColor: "text-blue-100",
        badgeBg: "bg-blue-950/20 border-blue-500 text-blue-300",
        cardNum: "•••• •••• •••• 5820",
        textColor: "text-blue-300",
        accentGradient: "from-blue-950/80 to-slate-900 border-blue-500/30"
      };
    } else {
      return {
        name: "Silver Essential",
        bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=400",
        icon: ShieldCheck,
        themeColor: "text-slate-100",
        badgeBg: "bg-slate-900/40 border-slate-750 text-slate-300",
        cardNum: "•••• •••• •••• 1052",
        textColor: "text-slate-400",
        accentGradient: "from-slate-800 to-stone-900 border-slate-500/30"
      };
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setIssuedCard(false);
    
    const steps = [
      "Gathering demographic vectors...",
      "Normalizing annual income scaling weights...",
      "Simulating decision forest partition splits...",
      "Calculating credit risk indicators..."
    ];
    
    let currentStepIdx = 0;
    setPipelineStep(steps[0]);

    const interval = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setPipelineStep(steps[currentStepIdx]);
      }
    }, 250);

    setTimeout(() => {
      clearInterval(interval);
      const evaluation = evaluateApplicant(profile, modelType);
      setResult(evaluation);
      setLoading(false);
    }, 1100);
  };

  const handleReset = () => {
    setProfile({
      gender: 'F',
      ownCar: 'N',
      ownRealty: 'Y',
      children: 0,
      income: 55000,
      incomeType: 'Working',
      education: 'Secondary / secondary special',
      familyStatus: 'Married',
      housingType: 'House / apartment',
      ageYears: 35,
      employedYears: 6,
      occupation: 'Laborers',
      familyMembers: 2
    });
    setResult(null);
    setIssuedCard(false);
  };

  const getFicoEquivalent = (riskFactor: number) => {
    const minFico = 300;
    const maxFico = 850;
    const range = maxFico - minFico;
    const score = Math.round(maxFico - (riskFactor / 100) * range);
    return score;
  };

  const ficoScore = result ? getFicoEquivalent(result.riskFactor) : null;

  const getFicoTier = (score: number) => {
    if (score >= 740) return { label: "Excellent (Super Prime)", color: "text-emerald-700 bg-emerald-50 border-emerald-200" };
    if (score >= 670) return { label: "Good (Prime)", color: "text-indigo-700 bg-indigo-50 border-indigo-200" };
    if (score >= 580) return { label: "Fair (Near Prime)", color: "text-amber-700 bg-amber-50 border-amber-200" };
    return { label: "Subprime (High Volatility)", color: "text-rose-700 bg-rose-50 border-rose-200" };
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800">
      
      {/* Interactive Controller / Model Switcher Header */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
            <Cpu className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Active Underwriter Model Selector
          </div>
          <h2 className="text-xl font-display font-extrabold text-slate-900 tracking-tight">Enterprise Automated Risk Evaluator</h2>
          <p className="text-slate-600 text-xs font-light leading-relaxed">
            Feed individual consumer variables into verified classifier pipelines to receive immediate probability ratios, optimal interest indexes, and automated pre-approvals.
          </p>
        </div>
        
        {/* Sleek Segmented Switcher */}
        <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 self-stretch lg:self-auto flex">
          <button
            type="button"
            onClick={() => setModelType('rf')}
            className={`flex-1 lg:flex-initial px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
              modelType === 'rf'
                ? 'bg-[#1e2e56] text-amber-300 font-bold shadow-md border border-[#142347]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Random Forest
          </button>
          <button
            type="button"
            onClick={() => setModelType('dt')}
            className={`flex-1 lg:flex-initial px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
              modelType === 'dt'
                ? 'bg-[#1e2e56] text-amber-300 font-bold shadow-md border border-[#142347]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Decision Tree
          </button>
          <button
            type="button"
            onClick={() => setModelType('lr')}
            className={`flex-1 lg:flex-initial px-4 py-2 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
              modelType === 'lr'
                ? 'bg-[#1e2e56] text-amber-300 font-bold shadow-md border border-[#142347]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Logistic Regression
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Highly Polished Intake Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          
          <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-8">
            
            {/* Section A Header */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold flex items-center justify-center text-xs">01</span>
                <h3 className="font-display font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-4 h-4 text-amber-500" /> Demographics & Identity
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Gender Toggle */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Gender Identity</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, gender: 'F' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.gender === 'F'
                          ? 'bg-[#1e2e56] text-amber-300 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Female
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, gender: 'M' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.gender === 'M'
                          ? 'bg-[#1e2e56] text-amber-300 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Male
                    </button>
                  </div>
                </div>

                {/* Age (Years) */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Age (Years)</label>
                    <span className="text-xs font-mono font-bold text-amber-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{profile.ageYears} Yrs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={18}
                      max={85}
                      value={profile.ageYears}
                      onChange={(e) => setProfile({ ...profile, ageYears: parseInt(e.target.value) || 35 })}
                      className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1e2e56]"
                    />
                  </div>
                </div>

                {/* Highest Education Tier */}
                <div className="space-y-2 md:col-span-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Highest Educational Background</label>
                  <div className="relative">
                    <select
                      value={profile.education}
                      onChange={(e) => setProfile({ ...profile, education: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 appearance-none cursor-pointer font-medium text-slate-800"
                    >
                      <option value="Secondary / secondary special">Secondary / High School</option>
                      <option value="Higher education">Higher Education / University Degree</option>
                      <option value="Incomplete higher">Incomplete Higher Education</option>
                      <option value="Lower secondary">Lower Secondary School</option>
                      <option value="Academic degree">Academic Doctorate / Master's Degree</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section B Header */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold flex items-center justify-center text-xs">02</span>
                <h3 className="font-display font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-amber-500" /> Capital & Assets Portfolio
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Annual Total Income */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Annual Certified Income</label>
                  <div className="relative rounded-xl shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <DollarSign className="h-4 w-4 text-slate-400" />
                    </div>
                    <input
                      type="number"
                      min={5000}
                      max={1000000}
                      step={5000}
                      value={profile.income}
                      onChange={(e) => setProfile({ ...profile, income: parseInt(e.target.value) || 0 })}
                      className="w-full text-xs font-mono rounded-xl border border-slate-200 bg-white pl-9 pr-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 font-bold text-slate-800"
                    />
                  </div>
                  {/* Quick-select income tags to make app feel super premium */}
                  <div className="flex gap-1.5 pt-1 overflow-x-auto pb-1 scrollbar-none">
                    {[35000, 65000, 110000, 185000].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setProfile({ ...profile, income: amt })}
                        className={`text-[9px] font-bold font-mono px-2 py-1 rounded-md border transition-all shrink-0 cursor-pointer ${
                          profile.income === amt
                            ? 'bg-[#1e2e56] border-[#142347] text-amber-300'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        ${(amt / 1000)}k
                      </button>
                    ))}
                  </div>
                </div>

                {/* Income Stream Category */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Inflow Source</label>
                  <div className="relative">
                    <select
                      value={profile.incomeType}
                      onChange={(e) => setProfile({ ...profile, incomeType: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 appearance-none cursor-pointer font-medium text-slate-800"
                    >
                      <option value="Working">Working / Standard Wages</option>
                      <option value="Commercial associate">Commercial Associate / Consulting</option>
                      <option value="Pensioner">Pensioner / Retired Funds</option>
                      <option value="State servant">State Servant / Government</option>
                      <option value="Student">Student Allocation</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Vehicle Ownership Toggle */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Vehicle Assets</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, ownCar: 'Y' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.ownCar === 'Y'
                          ? 'bg-[#1e2e56] text-amber-350 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Owns Vehicle
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, ownCar: 'N' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.ownCar === 'N'
                          ? 'bg-[#1e2e56] text-amber-350 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      None
                    </button>
                  </div>
                </div>

                {/* Property Ownership Toggle */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Real Estate Assets</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, ownRealty: 'Y' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.ownRealty === 'Y'
                          ? 'bg-[#1e2e56] text-amber-350 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      Owns Realty
                    </button>
                    <button
                      type="button"
                      onClick={() => setProfile({ ...profile, ownRealty: 'N' })}
                      className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                        profile.ownRealty === 'N'
                          ? 'bg-[#1e2e56] text-amber-350 shadow-md border border-[#142347] font-extrabold'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      None
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Section C Header */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-display font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-amber-500" /> Professional Tenure & Role
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Active Employment Years */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Employment Tenure</label>
                    <span className="text-xs font-mono font-bold text-amber-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{profile.employedYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={profile.employedYears}
                    onChange={(e) => setProfile({ ...profile, employedYears: parseInt(e.target.value) || 0 })}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1e2e56]"
                  />
                </div>

                {/* Occupation Category */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Occupation Segment</label>
                  <div className="relative">
                    <select
                      value={profile.occupation}
                      onChange={(e) => setProfile({ ...profile, occupation: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 appearance-none cursor-pointer font-medium text-slate-800"
                    >
                      <option value="Laborers">Laborers / Workers</option>
                      <option value="Core staff">Core Corporate Staff</option>
                      <option value="Sales staff">Sales & Retail Associates</option>
                      <option value="Managers">Managers & Executives</option>
                      <option value="Drivers">Drivers & Logistics</option>
                      <option value="High skill tech staff">High Skill Tech & Developers</option>
                      <option value="Accountants">Accountants & Finance</option>
                      <option value="Medicine staff">Medicine & Healthcare Staff</option>
                      <option value="Cooking staff">Cooking & Hospitality</option>
                      <option value="Security staff">Security & Protection Staff</option>
                      <option value="Cleaning staff">Cleaning & Maintenance</option>
                      <option value="Private service staff">Private Service Providers</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Section D Header */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-display font-extrabold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-500" /> Household Structure
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                {/* Family Members count */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Household Size</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={profile.familyMembers}
                    onChange={(e) => setProfile({ ...profile, familyMembers: Math.max(1, parseInt(e.target.value) || 2) })}
                    className="w-full text-xs font-mono rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 text-slate-800"
                  />
                </div>

                {/* Children Count */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Children Count</label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={profile.children}
                    onChange={(e) => setProfile({ ...profile, children: Math.max(0, parseInt(e.target.value) || 0) })}
                    className="w-full text-xs font-mono rounded-xl border border-slate-200 bg-white px-3.5 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 text-slate-800"
                  />
                </div>

                {/* Housing Type */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">Housing Type</label>
                  <div className="relative">
                    <select
                      value={profile.housingType}
                      onChange={(e) => setProfile({ ...profile, housingType: e.target.value })}
                      className="w-full text-xs rounded-xl border border-slate-200 bg-white px-3 py-3 outline-none focus:border-amber-500 focus:bg-slate-50 appearance-none cursor-pointer font-medium text-slate-800"
                    >
                      <option value="House / apartment">House / Apartment</option>
                      <option value="With parents">Living with Parents</option>
                      <option value="Municipal apartment">Municipal Housing</option>
                      <option value="Rented apartment">Rented Apartment</option>
                      <option value="Office apartment">Co-Office Residence</option>
                      <option value="Co-op apartment">Cooperative Apt.</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Action Submission Buttons */}
          <div className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-5 py-4 bg-[#1e2e56] hover:bg-[#243761] disabled:bg-slate-200 text-amber-300 border border-[#142347] font-display font-extrabold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-400" /> Evaluating risk matrices...
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4 text-amber-400" /> Run Risk Evaluation Profile
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 border border-slate-200 font-display font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              Reset
            </button>
          </div>

        </form>

        {/* RIGHT COLUMN: Highly Advanced, Sleek Diagnostic Credit Terminal Dashboard */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm min-h-[580px] flex flex-col justify-between relative overflow-hidden">
            
            {/* Header with high fidelity dossier tags */}
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                <div className="space-y-0.5">
                  <h4 className="font-display font-extrabold text-amber-800 text-xs uppercase tracking-widest">Risk Diagnostic Terminal</h4>
                  <span className="text-[10px] text-slate-500 font-light block">Decision core validation pipeline</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono font-bold bg-amber-50 text-amber-850 px-2 py-0.5 rounded border border-amber-200">
                    DOSSIER ID: RF-{(profile.income % 8999).toString().padStart(4, '0')}
                  </span>
                </div>
              </div>

              {/* IDLE STATE */}
              {!result && !loading && (
                <div className="py-24 flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-slate-100 animate-ping opacity-60"></div>
                    <div className="relative w-20 h-20 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 shadow-inner">
                      <Landmark className="w-9 h-9 text-slate-650" />
                    </div>
                  </div>
                  <div className="space-y-2 max-w-xs">
                    <p className="font-display font-extrabold text-slate-800 text-sm">System Idle - Awaiting Intake</p>
                    <p className="text-xs text-slate-600 font-light leading-relaxed">
                      Configure demographic and financial variables on the left panel, then trigger the evaluation framework.
                    </p>
                  </div>
                  {/* Mock telemetry lines to look very professional */}
                  <div className="pt-4 border-t border-slate-200 w-full flex justify-between text-[8px] font-mono text-slate-500">
                    <span>COEF: RF_COEFFICIENT_WEIGHTS</span>
                    <span>STATUS: ACTIVE ONLINE</span>
                  </div>
                </div>
              )}

              {/* LOADING TELEMETRY STATE */}
              {loading && (
                <div className="py-28 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-xl animate-pulse"></div>
                    <div className="relative h-16 w-16 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center shadow-sm">
                      <RefreshCw className="w-7 h-7 text-amber-600 animate-spin" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-amber-700 font-display font-extrabold tracking-wider uppercase animate-pulse">
                      {pipelineStep}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      Classifier: <span className="text-amber-700 font-bold">models/{modelType === 'rf' ? 'random_forest' : modelType === 'dt' ? 'decision_tree' : 'logistic_regression'}.pkl</span>
                    </p>
                  </div>
                </div>
              )}

              {/* DYNAMIC RESULTS PANEL */}
              {result && !loading && ficoScore && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* FICO Score dial and Underwriting assessment */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-15">
                      <Scale className="w-16 h-16 text-slate-400" />
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Circle indicator for Credit Score */}
                      <div className="relative flex items-center justify-center shrink-0">
                        <svg className="w-20 h-20 transform -rotate-90">
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke="#e2e8f0"
                            strokeWidth="6"
                            fill="transparent"
                          />
                          <circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke={result.approved ? "#10b981" : "#ef4444"}
                            strokeWidth="6"
                            fill="transparent"
                            strokeDasharray="213"
                            strokeDashoffset={213 - (213 * (ficoScore - 300)) / 550}
                            className="transition-all duration-1000 ease-out"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-xl font-display font-black text-slate-800 tracking-tighter leading-none">{ficoScore}</span>
                          <span className="text-[7px] uppercase tracking-wider text-slate-500 font-bold">FICO EQ</span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[9px] uppercase tracking-widest font-extrabold text-amber-700 block">Underwritten Scoring Equivalent</span>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded border ${getFicoTier(ficoScore).color}`}>
                            {getFicoTier(ficoScore).label}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-snug font-light">
                          Score calculated via weighted probabilities based on active {modelType.toUpperCase()} split iterations.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Verdict Badge Banner */}
                  {result.approved ? (
                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center gap-3.5 shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-600 block leading-none">Automated Verdict</span>
                        <h4 className="font-display font-extrabold text-emerald-800 text-xs">APPROVED - LOW DELINQUENCY VOLATILITY</h4>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 flex items-center gap-3.5 shadow-sm">
                      <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700 shrink-0">
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-rose-650 block leading-none">Automated Verdict</span>
                        <h4 className="font-display font-extrabold text-rose-800 text-xs">DECLINED - OUT OF SAFETY RANGE</h4>
                      </div>
                    </div>
                  )}

                  {/* High Fidelity Credit Card Showcase */}
                  {result.approved ? (
                    (() => {
                      const card = getCardDetails();
                      if (!card) return null;
                      const CardIcon = card.icon;
                      return (
                        <div className="space-y-3">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 block">Pre-Approved Underwritten Card Tier</span>
                          
                          {/* Credit Card Mockup Container */}
                          <div className={`relative w-full aspect-[1.58/1] rounded-2xl overflow-hidden shadow-xl border ${card.accentGradient} transition-all duration-300 group hover:-translate-y-1`}>
                            <img 
                              src={card.bgImage} 
                              alt="Approved Card Background" 
                              className="absolute inset-0 w-full h-full object-cover select-none filter brightness-95 opacity-85 hover:opacity-90 transition-opacity"
                              referrerPolicy="no-referrer"
                            />
                            {/* Card Content Overlay */}
                            <div className="absolute inset-0 p-5 flex flex-col justify-between text-white z-10 bg-black/35 backdrop-blur-[1px]">
                              <div className="flex justify-between items-start">
                                <div className="space-y-0.5">
                                  <span className="font-display font-black tracking-widest text-[9px] uppercase text-amber-300">CreditPredict</span>
                                  <span className="block text-[8px] tracking-widest uppercase opacity-90 font-semibold">{card.name}</span>
                                </div>
                                <div className="flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/20">
                                  <CardIcon className={`w-3.5 h-3.5 ${card.themeColor}`} />
                                  <span className="text-[8px] font-bold uppercase tracking-wider font-mono">Approved</span>
                                </div>
                              </div>

                              <div className="flex items-center justify-between">
                                {/* Gold Chip */}
                                <div className="w-8 h-6 rounded-md bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-200 border border-amber-400/40 p-1 flex flex-col justify-between">
                                  <div className="border-b border-amber-950/20 w-full h-0.5" />
                                  <div className="border-b border-amber-950/20 w-full h-0.5" />
                                  <div className="flex justify-between h-full">
                                    <div className="border-r border-amber-950/20 w-0.5 h-full" />
                                    <div className="border-l border-amber-950/20 w-0.5 h-full" />
                                  </div>
                                </div>
                                {/* Contactless waves */}
                                <div className="flex gap-0.5 items-end opacity-70">
                                  <div className="w-0.5 h-1 bg-white rounded-full"></div>
                                  <div className="w-0.5 h-2 bg-white rounded-full"></div>
                                  <div className="w-0.5 h-3 bg-white rounded-full"></div>
                                  <div className="w-0.5 h-4 bg-white rounded-full"></div>
                                </div>
                              </div>

                              <div className="space-y-1">
                                <div className="font-mono text-xs tracking-widest opacity-95">{card.cardNum}</div>
                                <div className="flex justify-between items-end text-[7px] opacity-80 uppercase tracking-wider">
                                  <div>
                                    <span className="block opacity-65 text-[6px]">Primary Cardholder</span>
                                    <span className="font-sans font-bold">A. APPLICANT</span>
                                  </div>
                                  <div className="text-right">
                                    <span className="block opacity-65 text-[6px]">Expiry</span>
                                    <span className="font-mono font-bold">12 / 31</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="space-y-3">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 block">Credit Eligibility Preview</span>
                      
                      {/* Declined Greyed-Out Card */}
                      <div className="relative w-full aspect-[1.58/1] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 flex flex-col justify-between p-5 text-slate-400 select-none">
                        <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-[1px] z-10 flex flex-col items-center justify-center text-center p-4">
                          <Lock className="w-7 h-7 text-rose-650 mb-2 drop-shadow-sm" />
                          <h5 className="text-[11px] font-display font-extrabold text-rose-700">Underwriting Criteria Unmet</h5>
                          <p className="text-[9px] text-rose-600 max-w-[190px] leading-tight mt-1 font-light">Repayment risk thresholds exceeded maximum safety levels.</p>
                        </div>
                        
                        <div className="flex justify-between items-start opacity-30">
                          <div>
                            <span className="font-display font-black tracking-widest text-[9px] uppercase">CreditPredict</span>
                            <span className="block text-[7px] tracking-widest uppercase font-semibold">PREVIEW MODE</span>
                          </div>
                          <ShieldAlert className="w-5 h-5 text-slate-400" />
                        </div>

                        <div className="w-8 h-6 rounded-md bg-slate-200 opacity-30"></div>

                        <div className="space-y-1 opacity-25">
                          <div className="font-mono text-xs tracking-widest">•••• •••• •••• ••••</div>
                          <div className="text-[7px]">APPLICANT RECORD</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Financial & Risk Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 hover:shadow-sm transition-shadow">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Allocated Credit Limit</span>
                      <div className="flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="text-slate-800 font-display font-extrabold text-xs">
                          {result.approved 
                            ? `$${Math.min(50000, Math.max(1500, Math.round((profile.income * 0.25) / 1000) * 1000)).toLocaleString()}`
                            : "$0"
                          }
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 hover:shadow-sm transition-shadow">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Standard APR Index</span>
                      <div className="flex items-center gap-1">
                        <Percent className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span className="text-slate-800 font-display font-extrabold text-xs">
                          {result.approved 
                            ? `${(10.99 + parseFloat((result.riskFactor * 0.15).toFixed(2)))}%`
                            : "N/A"
                          }
                        </span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 hover:shadow-sm transition-shadow">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Simulated Default Risk</span>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className={`text-[10px] font-bold ${result.approved ? 'text-emerald-600' : 'text-rose-650'}`}>
                            {result.riskFactor}%
                          </span>
                          <span className="text-[8px] font-mono text-slate-450">Target &lt; 45%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${result.approved ? 'bg-emerald-500' : 'bg-rose-500'}`}
                            style={{ width: `${result.riskFactor}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 hover:shadow-sm transition-shadow">
                      <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-bold">Underwriter Confidence</span>
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-800 text-[10px] font-bold">
                            {result.confidence}%
                          </span>
                          <span className="text-[8px] font-mono text-slate-450">RF Stability</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full bg-indigo-600"
                            style={{ width: `${result.confidence}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decision Drivers & Factors */}
                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowDossierDetails(!showDossierDetails)}
                      className="w-full flex justify-between items-center text-[10px] font-display font-extrabold text-amber-700 uppercase tracking-widest border-b border-slate-200 pb-1.5 cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-650" /> Underwriting Core Observations
                      </span>
                      <span className="text-slate-500 text-xs font-mono">{showDossierDetails ? 'Hide' : 'Expand'}</span>
                    </button>
                    
                    {showDossierDetails && (
                      <ul className="space-y-2 text-xs text-slate-600 font-light leading-relaxed animate-fade-in bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        {result.reasons.map((reason, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            {result.approved ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0 mt-0.5" />
                            )}
                            <span className="text-slate-700">{reason}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Action Trigger Area (Pre-approved only) */}
                  {result.approved && (
                    <div className="pt-1">
                      {!issuedCard ? (
                        <button
                          type="button"
                          onClick={() => setIssuedCard(true)}
                          className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-[10px] font-display font-extrabold uppercase tracking-widest rounded-xl shadow-md hover:shadow-emerald-500/10 transition-all cursor-pointer flex items-center justify-center gap-2 group transform hover:-translate-y-0.5"
                        >
                          <Wallet className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" /> Digitize & Provision Card to Wallet
                        </button>
                      ) : (
                        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-2 animate-fade-in">
                          <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-650">
                            <CheckCircle2 className="w-4.5 h-4.5 animate-pulse" />
                          </div>
                          <div className="space-y-0.5">
                            <h5 className="text-[11px] font-bold text-emerald-850">Card Provisioned Successfully!</h5>
                            <p className="text-[10px] text-emerald-600 font-light">Digital account key issued securely. Accessible via standard wallet framework.</p>
                          </div>
                          <div className="pt-1.5 border-t border-emerald-200 flex justify-between text-[8px] font-mono text-emerald-600">
                            <span>TOKEN: SEC-9981X</span>
                            <span>STATUS: ACTIVE & VALID</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {!result.approved && (
                    <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-[10px] text-slate-650 leading-relaxed font-light">
                      <span className="font-bold text-amber-850 block font-display mb-0.5 uppercase tracking-wider text-[9px] flex items-center gap-1">
                        <Sparkle className="w-3 h-3 text-amber-600" /> Optimization Path recommendations
                      </span>
                      To transform this application into an eligible range, consider raising the simulated annual income limit above $45,000, extending active employment tenure, or linking a collateral asset (such as real estate properties).
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Model Footer Info */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-[8px] text-slate-500 font-mono mt-6 shrink-0">
              <span>ALGORITHM: <strong className="text-slate-700">{modelType === 'rf' ? 'Random Forest (Champ)' : modelType === 'dt' ? 'Decision Tree' : 'Logistic Regression'}</strong></span>
              <span>STATE: <strong className="text-slate-700">Secure Sandboxed Engine</strong></span>
            </div>
          </div>

          {/* Form Context Info Card */}
          <div className="p-5 bg-slate-50 rounded-3xl border border-slate-200 flex gap-3.5 items-start">
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wide block">Data Science Note:</span>
              <p className="text-[10px] text-slate-600 leading-relaxed font-light">
                Values mapped in this interface replicate a structured pandas DataFrame sent to a Python model. Features undergo ordinal mapping and scaling before predictions are evaluated under the corresponding decision score boundaries.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
