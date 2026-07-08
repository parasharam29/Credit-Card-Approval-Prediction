import { 
  Shield, 
  Sparkles, 
  Database, 
  BarChart3, 
  ChevronRight, 
  FileCode2,
  CreditCard,
  Zap,
  ShieldCheck,
  Crown,
  TrendingUp,
  Award,
  Wallet,
  CheckCircle2,
  Fingerprint,
  Lock
} from 'lucide-react';

const cardTiers = [
  {
    id: "silver",
    name: "Silver Essential",
    tagline: "Accessible everyday credit",
    scoreReq: "Confidence: >50%",
    incomeReq: "Min. Income: $15,000",
    bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=400",
    icon: ShieldCheck,
    benefits: ["Zero Annual Fee", "1.5% Flat Cashback", "Purchase Protection"],
    cardNum: "•••• •••• •••• 1052",
    themeColor: "text-slate-100",
    badgeBg: "bg-slate-800 text-slate-300 border-slate-700",
    accentColor: "text-slate-400"
  },
  {
    id: "cobalt",
    name: "Cobalt Premium",
    tagline: "Engineered for high spenders",
    scoreReq: "Confidence: >70%",
    incomeReq: "Min. Income: $45,000",
    bgImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400",
    icon: TrendingUp,
    benefits: ["3x Points on Dining", "Travel Protection", "Zero Foreign Fees"],
    cardNum: "•••• •••• •••• 5820",
    themeColor: "text-blue-100",
    badgeBg: "bg-blue-950/80 text-blue-300 border-blue-900/50",
    accentColor: "text-[#456bbd]"
  },
  {
    id: "gold",
    name: "Amber Gold Executive",
    tagline: "Elevated luxury & rewards",
    scoreReq: "Confidence: >85%",
    incomeReq: "Min. Income: $85,000",
    bgImage: "https://images.unsplash.com/photo-1618005198143-e528346d9a59?auto=format&fit=crop&q=80&w=400",
    icon: Zap,
    benefits: ["4x Dining & Groceries", "$120 Dining Credits", "Priority Pass Lounge"],
    cardNum: "•••• •••• •••• 9924",
    themeColor: "text-amber-100",
    badgeBg: "bg-amber-950/80 text-amber-300 border-amber-900/50",
    accentColor: "text-amber-500"
  },
  {
    id: "obsidian",
    name: "Obsidian Infinite",
    tagline: "The pinnacle of prestige",
    scoreReq: "Confidence: >95%",
    incomeReq: "Min. Income: $150,000",
    bgImage: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=400",
    icon: Crown,
    benefits: ["Unlimited Airport Club", "24/7 Dedicated Concierge", "Elite Hotel Upgrades"],
    cardNum: "•••• •••• •••• 0001",
    themeColor: "text-yellow-400",
    badgeBg: "bg-stone-900 text-yellow-400 border-yellow-500/30",
    accentColor: "text-yellow-500"
  }
];

interface DashboardTabProps {
  onNavigate: (tab: string) => void;
}

export default function DashboardTab({ onNavigate }: DashboardTabProps) {
  return (
    <div className="space-y-10 animate-fade-in font-sans text-slate-850">
      {/* Hero Banner Section with project related background decoration */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111625] via-[#1a233a] to-[#0d121f] text-white p-8 md:p-14 shadow-2xl border border-indigo-950/40">
        {/* Subtle finance visualization background image inside the hero banner */}
        <img 
          src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1200" 
          alt="Financial Charts Grid" 
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07] select-none mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <div className="relative max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/25 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> High-Fidelity ML Risk Predictor
          </div>
          
          <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-tight text-stone-50">
            Credit Card Approval <br className="hidden md:block"/>
            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-stone-100 bg-clip-text text-transparent text-glow font-black">Decision Core System</span>
          </h1>
          
          <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed font-light">
            An enterprise-grade credit underwriting support platform. 
            Harnessing multi-dimensional demographic parameters, structural income data, and machine learning models to assess applicant credit worthiness with extreme statistical confidence.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => onNavigate('predictor')}
              className="px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0d121f] font-extrabold rounded-xl shadow-lg shadow-amber-500/15 transition-all duration-300 flex items-center gap-2 group cursor-pointer transform hover:-translate-y-0.5"
            >
              Start Prediction App
              <ChevronRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('eda')}
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-100 border border-white/10 font-bold rounded-xl transition-all duration-300 cursor-pointer backdrop-blur-md"
            >
              Explore EDA Charts
            </button>
          </div>
        </div>
      </div>

      {/* Internship Objectives Grid */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-8 bg-amber-500 rounded-full"></div>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Project Lifecycle & Objectives</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-8 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-all duration-300 border border-slate-200 hover:border-amber-500/40 group">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-650 group-hover:scale-110 transition-transform">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-xl leading-snug">1. Data Engineering</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Merging demographics from <code className="bg-slate-50 border border-slate-200 text-[11px] px-1.5 py-0.5 rounded text-amber-600 font-mono">application_record</code> and loan status from <code className="bg-slate-50 border border-slate-200 text-[11px] px-1.5 py-0.5 rounded text-amber-600 font-mono">credit_record</code>. 
              Engineering balance windows and family dependencies.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-all duration-300 border border-slate-200 hover:border-indigo-500/40 group">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-650 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-xl leading-snug">2. Exploratory Analysis</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Univariate distribution plotting on occupation, income brackets, and education. 
              Multivariate correlation matrix and boxplots to isolate credit delinquency risk indicators.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-all duration-300 border border-slate-200 hover:border-emerald-500/40 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-650 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-xl leading-snug">3. Ensemble Classifier</h3>
            <p className="text-slate-600 text-sm leading-relaxed font-light">
              Training Logistic Regression, Decision Trees, and Random Forests. Scaling variables, 
              evaluating ROC-AUC curves, and exporting calibrated classifiers.
            </p>
          </div>
        </div>
      </div>

      {/* Credit Card Tier Suite Showcase */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-8 bg-amber-500 rounded-full"></div>
              <h2 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">CreditPredict Underwritten Card Suite</h2>
            </div>
            <p className="text-slate-600 text-sm max-w-2xl font-light">
              Our Random Forest model acts as the automated underwriter for these four premium tiers. High credit approval thresholds optimize repayment security while granting exclusive rewards.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full shrink-0">
            <Lock className="w-3.5 h-3.5 animate-pulse text-amber-500" /> Instant ML Underwriting Enabled
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardTiers.map((card) => {
            const CardIcon = card.icon;
            return (
              <div 
                key={card.id} 
                className="glass-panel p-5 rounded-3xl border border-slate-200 hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between group"
              >
                {/* Visual Credit Card Mockup */}
                <div className="relative w-full aspect-[1.58/1] rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow border border-white/10">
                  {/* Backdrop texture image */}
                  <img 
                    src={card.bgImage} 
                    alt={`${card.name} texture background`}
                    className="absolute inset-0 w-full h-full object-cover select-none filter brightness-95 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle color mask */}
                  <div className={`absolute inset-0 bg-gradient-to-br bg-opacity-35 opacity-40`} />

                  {/* Card Details Overlay */}
                  <div className="absolute inset-0 p-4 flex flex-col justify-between text-white z-10 bg-black/40 backdrop-blur-[0.5px]">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="font-display font-black tracking-widest text-[9px] uppercase text-amber-400">CreditPredict</span>
                        <span className="text-[7px] tracking-wider uppercase opacity-80">{card.name}</span>
                      </div>
                      <CardIcon className={`w-5 h-5 ${card.themeColor} drop-shadow`} />
                    </div>

                    {/* Chip and Contactless logo */}
                    <div className="flex items-center justify-between">
                      {/* Gold/Silver Chip Graphic */}
                      <div className="w-8 h-6 rounded-md bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-200 border border-amber-400/40 p-1 flex flex-col justify-between">
                        <div className="border-b border-amber-950/20 w-full h-0.5" />
                        <div className="border-b border-amber-950/20 w-full h-0.5" />
                        <div className="flex justify-between h-full">
                          <div className="border-r border-amber-950/20 w-0.5 h-full" />
                          <div className="border-l border-amber-950/20 w-0.5 h-full" />
                        </div>
                      </div>
                      {/* Contactless symbol */}
                      <div className="flex gap-0.5 items-end opacity-70">
                        <div className="w-0.5 h-1 bg-white rounded-full"></div>
                        <div className="w-0.5 h-2 bg-white rounded-full"></div>
                        <div className="w-0.5 h-3 bg-white rounded-full"></div>
                        <div className="w-0.5 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="font-mono text-xs tracking-widest opacity-90">{card.cardNum}</div>
                      <div className="flex justify-between items-center text-[7px] opacity-75">
                        <span className="font-sans uppercase">PRE-APPROVED APPLICANT</span>
                        <span className="font-mono">12 / 31</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Info & Requirements */}
                <div className="mt-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <h4 className="font-display font-extrabold text-slate-900 text-base leading-snug">{card.name}</h4>
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${card.badgeBg}`}>
                        {card.id === 'obsidian' ? 'Elite Tier' : 'Pre-Approved'}
                      </span>
                    </div>
                    <p className="text-slate-500 text-xs font-light">{card.tagline}</p>
                  </div>

                  {/* ML Criteria Limits */}
                  <div className="p-3 bg-slate-50 border border-slate-250 rounded-2xl space-y-1 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Approval Threshold:</span>
                      <strong className="text-slate-800 font-bold font-mono">{card.scoreReq}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Income Standard:</span>
                      <strong className="text-slate-800 font-bold font-mono">{card.incomeReq}</strong>
                    </div>
                  </div>

                  {/* Perks Bullet List */}
                  <div className="space-y-1.5 pt-1 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Exclusive Privileges</span>
                    <ul className="space-y-1">
                      {card.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-1.5 text-xs text-slate-700 font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate('predictor')}
                    className="w-full mt-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 hover:text-slate-900 border border-slate-250 font-display font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <Fingerprint className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Test Eligibility
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Model Status Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50/70 via-white to-slate-50 rounded-3xl p-8 border border-indigo-100 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>
        <div className="relative space-y-2.5 text-center md:text-left animate-fade-in">
          <h3 className="font-display font-bold text-slate-900 text-xl flex items-center gap-2 justify-center md:justify-start">
            <Shield className="w-5.5 h-5.5 text-indigo-600" /> Model Champion Deployed Successfully
          </h3>
          <p className="text-slate-600 text-sm max-w-2xl font-light leading-relaxed">
            Our <strong className="text-slate-900 font-bold">Random Forest Classifier</strong> achieved an optimal <strong className="text-indigo-650 font-bold">ROC-AUC score of 0.88</strong> and an accuracy of <strong className="text-indigo-650 font-bold">91.4%</strong>. 
            The production-grade ensemble classifier is fully calibrated to run real-time risk diagnostic inferences with sub-millisecond response latency.
          </p>
        </div>
        
        <button
          onClick={() => onNavigate('modelArena')}
          className="relative z-10 px-5 py-3 bg-[#1e2e56] hover:bg-[#2c3f71] text-amber-300 text-sm font-bold rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-2 shrink-0 cursor-pointer border border-[#142347]"
        >
          <FileCode2 className="w-4 h-4 text-amber-400" /> View Model Arena
        </button>
      </div>
    </div>
  );
}
