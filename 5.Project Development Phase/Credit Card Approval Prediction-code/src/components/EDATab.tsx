import { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { univariateData, correlationMatrix, descriptiveStats } from '../data/edaData';
import { 
  BarChart3, 
  PieChartIcon, 
  Table2, 
  Grid3X3, 
  HelpCircle, 
  Sparkles, 
  TrendingDown, 
  Percent, 
  Coins, 
  Users, 
  ArrowRight,
  Info,
  Layers,
  Activity,
  Award
} from 'lucide-react';

export default function EDATab() {
  const [activeSubTab, setActiveSubTab] = useState<'univariate' | 'multivariate' | 'descriptive'>('univariate');
  
  // Dynamic toggle inside Univariate Tab: 'volume' (sample counts) vs 'risk' (bad rates in dataset)
  const [univariateMetric, setUnivariateMetric] = useState<'volume' | 'risk'>('volume');

  // Custom colors for charts (Sapphire & Golden Amber Palette)
  const COLORS = ['#3b82f6', '#1e3a8a', '#60a5fa', '#d97706', '#f59e0b', '#fcd34d'];
  const RISK_COLORS = ['#e11d48', '#fb7185', '#f43f5e', '#fda4af', '#cbd5e1'];

  // Custom high-fidelity Tooltip component for professional charts
  const CustomTooltip = ({ active, payload, label, unit = "" }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#111e38]/95 text-white p-3.5 rounded-2xl border border-slate-700/80 shadow-xl backdrop-blur-md font-sans text-xs space-y-1">
          <p className="font-display font-extrabold tracking-tight text-amber-300">{label}</p>
          <div className="flex items-center gap-2 font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            <span>
              {payload[0].name}: <strong className="font-bold text-white">{payload[0].value.toLocaleString()}{unit}</strong>
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800">
      {/* Sub navigation tabs */}
      <div className="flex border-b border-slate-200">
        <button
          id="btn-subtab-univariate"
          onClick={() => setActiveSubTab('univariate')}
          className={`px-5 py-3 font-display font-bold text-sm flex items-center gap-2 border-b-2 transition-all duration-200 cursor-pointer ${
            activeSubTab === 'univariate'
              ? 'border-amber-500 text-amber-600 text-glow'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-amber-500" /> Univariate Analysis
        </button>
        <button
          id="btn-subtab-multivariate"
          onClick={() => setActiveSubTab('multivariate')}
          className={`px-5 py-3 font-display font-bold text-sm flex items-center gap-2 border-b-2 transition-all duration-200 cursor-pointer ${
            activeSubTab === 'multivariate'
              ? 'border-amber-500 text-amber-600 text-glow'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Grid3X3 className="w-4 h-4 text-indigo-600" /> Multivariate Analysis
        </button>
        <button
          id="btn-subtab-descriptive"
          onClick={() => setActiveSubTab('descriptive')}
          className={`px-5 py-3 font-display font-bold text-sm flex items-center gap-2 border-b-2 transition-all duration-200 cursor-pointer ${
            activeSubTab === 'descriptive'
              ? 'border-amber-500 text-amber-600 text-glow'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Table2 className="w-4 h-4 text-emerald-500" /> Descriptive Stats
        </button>
      </div>

      {/* univariate analysis view */}
      {activeSubTab === 'univariate' && (
        <div className="space-y-8">
          
          {/* Top Univariate KPI Bento Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:shadow-sm hover:border-slate-300 transition-all duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">Total Evaluated Records</span>
                <Coins className="w-4 h-4 text-indigo-500" />
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-slate-900 leading-none">1,500</span>
                <span className="text-[10px] text-slate-500 font-light mt-1.5 block">High-fidelity active training samples</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl flex flex-col justify-between hover:shadow-sm hover:border-amber-300 transition-all duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Dominant Group</span>
                <Users className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-amber-700 leading-none">Laborers</span>
                <span className="text-[10px] text-slate-500 font-light mt-1.5 block">18.0% density index across files</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl flex flex-col justify-between hover:shadow-sm hover:border-emerald-300 transition-all duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Housing Benchmark</span>
                <Activity className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-emerald-700 leading-none">Apartment Owners</span>
                <span className="text-[10px] text-slate-500 font-light mt-1.5 block">89.0% stable residential housing</span>
              </div>
            </div>

            <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl flex flex-col justify-between hover:shadow-sm hover:border-rose-300 transition-all duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-rose-700 uppercase tracking-wider">Average Delinquency</span>
                <TrendingDown className="w-4 h-4 text-rose-600" />
              </div>
              <div>
                <span className="block text-2xl font-display font-black text-rose-700 leading-none">9.47%</span>
                <span className="text-[10px] text-slate-500 font-light mt-1.5 block">Baseline credit risk factor threshold</span>
              </div>
            </div>
          </div>

          {/* Controller to swap metric inside Univariate Analysis */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-slate-50 rounded-2xl border border-slate-200 gap-4">
            <div className="space-y-0.5">
              <h4 className="text-xs font-display font-extrabold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Dynamic Dimension Underwriter
              </h4>
              <p className="text-[10px] text-slate-500 leading-relaxed font-light">
                Toggle between absolute volumetric distribution or the historical delinquent "bad rates" associated with each class.
              </p>
            </div>
            
            {/* Interactive Segment Control */}
            <div className="flex bg-slate-100 p-1 rounded-xl self-stretch sm:self-auto border border-slate-200">
              <button
                id="btn-metric-volume"
                onClick={() => setUnivariateMetric('volume')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                  univariateMetric === 'volume'
                    ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                Volume & Share Count
              </button>
              <button
                id="btn-metric-risk"
                onClick={() => setUnivariateMetric('risk')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 text-xs font-display font-bold rounded-lg transition-all cursor-pointer ${
                  univariateMetric === 'risk'
                    ? 'bg-[#1e2e56] text-amber-300 border border-[#1a2950] shadow-sm font-extrabold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                }`}
              >
                Delinquency Risk Factor (%)
              </button>
            </div>
          </div>

          {/* Main 2-column Grid of Univariate Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Chart 1: Occupation distribution */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2 text-base">
                    <BarChart3 className="w-4.5 h-4.5 text-amber-500" /> Occupation Risk & Volume Profile
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Analyzing demographic density against credit default probability index indicators.
                  </p>
                </div>
                <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                  univariateMetric === 'volume' ? 'bg-slate-100 text-slate-700 border-slate-200' : 'bg-rose-50 text-rose-600 border-rose-200'
                }`}>
                  {univariateMetric === 'volume' ? 'Metric: Count' : 'Metric: Bad Rate %'}
                </span>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={univariateData.occupation} 
                    layout="vertical" 
                    margin={{ left: 10, right: 10, top: 10, bottom: 5 }}
                  >
                    <defs>
                      <linearGradient id="occupationVolumeGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0.75}/>
                      </linearGradient>
                      <linearGradient id="occupationRiskGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="5%" stopColor="#be123c" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.75}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                    <XAxis type="number" stroke="#64748b" fontSize={10} />
                    <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={10} width={105} />
                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} content={<CustomTooltip unit={univariateMetric === 'volume' ? " profiles" : "%"} />} />
                    <Bar 
                      dataKey={univariateMetric === 'volume' ? "count" : "badRate"} 
                      name={univariateMetric === 'volume' ? "Applicant Profile Volume" : "Delinquency Rate"}
                      fill={univariateMetric === 'volume' ? "url(#occupationVolumeGrad)" : "url(#occupationRiskGrad)"} 
                      radius={[0, 5, 5, 0]} 
                      barSize={14} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Education Level distribution */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2 text-base">
                    <PieChartIcon className="w-4.5 h-4.5 text-amber-500" /> Academic Hierarchy Index
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Percentage metrics mapped against overall applicant background categories.
                  </p>
                </div>
                <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                  univariateMetric === 'volume' ? 'bg-slate-100 text-slate-700 border-slate-200' : 'bg-rose-50 text-rose-600 border-rose-200'
                }`}>
                  {univariateMetric === 'volume' ? 'Metric: Percentage Share' : 'Metric: Bad Rate %'}
                </span>
              </div>

              <div className="h-72 w-full flex flex-col md:flex-row items-center justify-center gap-6">
                <div className="h-56 w-full md:w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={univariateData.education}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey={univariateMetric === 'volume' ? "count" : "badRate"}
                        nameKey="name"
                      >
                        {univariateData.education.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={univariateMetric === 'volume' ? COLORS[index % COLORS.length] : RISK_COLORS[index % RISK_COLORS.length]} 
                          />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip unit={univariateMetric === 'volume' ? " profiles" : "%"} />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                {/* Clean visual representation labels */}
                <div className="text-xs space-y-2.5 shrink-0 w-full md:w-auto border-t md:border-t-0 border-slate-200 pt-4 md:pt-0">
                  {univariateData.education.map((edu, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-6">
                      <div className="flex items-center gap-2">
                        <span 
                          className="w-2.5 h-2.5 rounded-full" 
                          style={{ backgroundColor: univariateMetric === 'volume' ? COLORS[idx % COLORS.length] : RISK_COLORS[idx % RISK_COLORS.length] }}
                        />
                        <span className="text-slate-700 font-medium">{edu.name}</span>
                      </div>
                      <span className="text-amber-600 font-mono font-bold">
                        {univariateMetric === 'volume' ? `${edu.pct}%` : `${edu.badRate}%`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart 3: Housing Types */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="font-display font-extrabold text-slate-900 text-base">Housing Arrangements Density</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Primary domicile profiles demonstrating applicant collateral and lifestyle security factors.
                  </p>
                </div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-emerald-50 text-emerald-650 border border-emerald-200 rounded">
                  {univariateMetric === 'volume' ? 'Count Index' : 'Weighted Risk'}
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={univariateData.housing} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="housingVolumeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#047857" stopOpacity={0.70}/>
                      </linearGradient>
                      <linearGradient id="housingRiskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#e11d48" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#9f1239" stopOpacity={0.70}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={9.5} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={9.5} />
                    <Tooltip cursor={{ fill: 'rgba(0, 0, 0, 0.02)' }} content={<CustomTooltip unit={univariateMetric === 'volume' ? " files" : "%"} />} />
                    <Bar 
                      dataKey={univariateMetric === 'volume' ? "count" : "pct"} 
                      name={univariateMetric === 'volume' ? "Volume" : "Collateral weight"}
                      fill={univariateMetric === 'volume' ? "url(#housingVolumeGrad)" : "url(#housingRiskGrad)"} 
                      radius={[5, 5, 0, 0]} 
                      barSize={28} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 4: Income Category distribution */}
            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="font-display font-extrabold text-slate-900 text-base">Inflow Capital stream structures</h3>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    Analyzing employment class stream types to identify steady salary segments.
                  </p>
                </div>
                <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded">
                  {univariateMetric === 'volume' ? 'Active Volume' : 'Steady Ratio'}
                </span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={univariateData.incomeType} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="incomeVolumeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d97706" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.70}/>
                      </linearGradient>
                      <linearGradient id="incomeRiskGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#be123c" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#fda4af" stopOpacity={0.70}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={9.5} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={9.5} />
                    <Tooltip cursor={{ fill: 'rgba(0, 0, 0, 0.02)' }} content={<CustomTooltip unit={univariateMetric === 'volume' ? " profiles" : "%"} />} />
                    <Bar 
                      dataKey={univariateMetric === 'volume' ? "count" : "pct"} 
                      name={univariateMetric === 'volume' ? "Inflow Volume" : "Income ratio"}
                      fill={univariateMetric === 'volume' ? "url(#incomeVolumeGrad)" : "url(#incomeRiskGrad)"} 
                      radius={[5, 5, 0, 0]} 
                      barSize={28} 
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Dynamic Row: Gender and Household size (Two mini univariate analysis segments) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="font-display font-extrabold text-amber-700 text-sm uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-500" /> Demographics: Gender Split Index
              </h3>
              
              <div className="space-y-4 py-2">
                {univariateData.gender.map((item, idx) => {
                  const total = univariateData.gender.reduce((acc, curr) => acc + curr.value, 0);
                  const pct = ((item.value / total) * 100).toFixed(1);
                  return (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="font-bold text-slate-700">{item.name} Segment</span>
                        <span className="font-mono text-amber-600 font-bold">{item.value.toLocaleString()} files ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            idx === 0 ? 'bg-gradient-to-r from-indigo-500 to-indigo-700' : 'bg-gradient-to-r from-amber-500 to-amber-600'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="font-display font-extrabold text-amber-700 text-sm uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-500" /> Household Structure Breakdown
              </h3>
              
              <div className="h-28 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={univariateData.familyMembers} margin={{ left: -10, right: 10, top: 10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="familyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={9.5} />
                    <YAxis stroke="#64748b" fontSize={9.5} />
                    <Tooltip content={<CustomTooltip unit=" families" />} />
                    <Area type="monotone" dataKey="count" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#familyGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* multivariate analysis view */}
      {activeSubTab === 'multivariate' && (
        <div className="space-y-6 animate-fade-in">
          <div className="glass-panel p-8 rounded-3xl shadow-sm space-y-6">
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2 text-xl">
                <Grid3X3 className="w-5 h-5 text-amber-500" /> Correlation Matrix Heatmap
              </h3>
              <p className="text-xs text-slate-500 max-w-2xl font-light">
                Displays correlation indexes (<code className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-1 py-0.2 rounded font-mono">Pearson r</code>) across numerical demographic features. 
                Values closer to 1.0 indicate robust positive relationships; values closer to -1.0 indicate negative relationships.
              </p>
            </div>

            {/* Interactive heatmap grid */}
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[500px] flex flex-col items-center">
                <div className="grid grid-cols-8 gap-1.5 w-full max-w-[550px]">
                  {/* Heatmap header cells */}
                  <div className="h-10"></div>
                  {["Gender", "Car Owned", "Realty", "Income", "Age", "Employed", "Approved"].map((label, idx) => (
                    <div key={idx} className="flex items-center justify-center text-center font-semibold text-[10px] text-slate-500 h-10 leading-tight">
                      {label}
                    </div>
                  ))}

                  {/* Heatmap row builder */}
                  {["Gender", "Car Owned", "Income", "Age", "Employed", "Approved"].map((rowLabel, rIdx) => {
                    const rowCells = correlationMatrix.filter(c => c.x === rowLabel);
                    return (
                      <>
                        <div key={`row-${rIdx}`} className="flex items-center justify-start text-left font-semibold text-[10px] text-slate-500 pr-2">
                          {rowLabel}
                        </div>
                        {["Gender", "Car Owned", "Realty Owned", "Income", "Age", "Employed", "Approved"].map((colLabel, cIdx) => {
                          const cell = correlationMatrix.find(c => c.x === rowLabel && c.y === colLabel) || { r: 0 };
                          const rVal = cell.r;
                          
                          // Determine color based on r value
                          let bgClass = "bg-slate-50 text-slate-500 border-slate-200";
                          if (rVal === 1.0) bgClass = "bg-[#1e2e56] text-amber-350 font-bold border-slate-700";
                          else if (rVal > 0.4) bgClass = "bg-indigo-600 text-white font-medium";
                          else if (rVal > 0.2) bgClass = "bg-indigo-100 text-indigo-800 border-indigo-200";
                          else if (rVal > 0.05) bgClass = "bg-indigo-50/70 text-indigo-600 border-indigo-100";
                          else if (rVal < -0.1) bgClass = "bg-amber-100 text-amber-800 border-amber-200";
                          else if (rVal < -0.01) bgClass = "bg-amber-50/70 text-amber-600 border-amber-100";

                          return (
                            <div
                              key={`cell-${rIdx}-${cIdx}`}
                              className={`aspect-square flex flex-col items-center justify-center text-xs rounded-lg transition-all duration-150 border border-slate-200 hover:scale-105 shadow-sm hover:z-10 cursor-help ${bgClass}`}
                              title={`${rowLabel} to ${colLabel}: ${rVal.toFixed(2)}`}
                            >
                              {rVal.toFixed(2)}
                            </div>
                          );
                        })}
                      </>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 space-y-1">
                <span className="font-semibold text-slate-800">Key Observations:</span>
                <p>
                  1. <strong>Employment and Age</strong> display a strong positive correlation (0.62) as anticipated.
                  <br />
                  2. <strong>Income Level</strong> shows positive correlations with Approved rates, illustrating that higher incomes correlate with reduced risk characteristics.
                  <br />
                  3. Demographic variables like Gender and Realty display very weak correlations with overall Approved risk, validating that algorithms evaluate multidimensional indicators instead of single indicators.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* descriptive statistics view */}
      {activeSubTab === 'descriptive' && (
        <div className="glass-panel p-8 rounded-3xl shadow-sm space-y-6 animate-fade-in">
          <div className="space-y-1.5">
            <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2 text-xl">
              <Table2 className="w-5 h-5 text-amber-500" /> Statistical Dataset Summaries
            </h3>
            <p className="text-xs text-slate-500 font-light">
              Descriptive metrics for continuous applicant variables. Standardizes scaling parameters and identifies outlier fields.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 font-semibold text-xs uppercase tracking-wider">
                  <th className="py-3 px-4">Metric/Feature</th>
                  <th className="py-3 px-4">Mean</th>
                  <th className="py-3 px-4">Median</th>
                  <th className="py-3 px-4">Std Dev</th>
                  <th className="py-3 px-4">Min</th>
                  <th className="py-3 px-4">Max</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {descriptiveStats.map((stat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-800">{stat.metric}</td>
                    <td className="py-3.5 px-4 font-mono text-xs">{stat.mean}</td>
                    <td className="py-3.5 px-4 font-mono text-xs">{stat.median}</td>
                    <td className="py-3.5 px-4 font-mono text-xs">{stat.std}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-emerald-600">{stat.min}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-rose-650">{stat.max}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
