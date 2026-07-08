import { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  ReferenceLine, 
  Legend 
} from 'recharts';
import { featureImportances } from '../data/edaData';
import { 
  ShieldCheck, 
  Award, 
  TrendingUp, 
  Cpu, 
  Info,
  Sliders,
  Sparkles,
  GitBranch,
  Activity,
  Percent,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Flame,
  Binary,
  Compass,
  Lock
} from 'lucide-react';
import { ModelMetrics } from '../types';

export default function ModelArenaTab() {
  const [selectedModelIdx, setSelectedModelIdx] = useState<number>(0);
  const [threshold, setThreshold] = useState<number>(0.50);

  const models: ModelMetrics[] = [
    {
      name: "Random Forest Classifier",
      accuracy: 0.914,
      precision: 0.925,
      recall: 0.892,
      f1Score: 0.908,
      rocAuc: 0.884,
      description: "CHAMPION: Combines multi-decision-tree bagging with feature bagging to dramatically suppress overfitting while remaining robust to raw, unscaled outliers."
    },
    {
      name: "Decision Tree Classifier",
      accuracy: 0.871,
      precision: 0.865,
      recall: 0.850,
      f1Score: 0.857,
      rocAuc: 0.812,
      description: "Pruned tree model (max_depth=6). Captures clean hierarchical split logic but suffers from moderate split variance across unobserved boundary combinations."
    },
    {
      name: "Logistic Regression",
      accuracy: 0.825,
      precision: 0.814,
      recall: 0.798,
      f1Score: 0.806,
      rocAuc: 0.781,
      description: "Baseline linear model. Scaled with StandardScaler and L2 penalty. Struggles to resolve highly non-linear categorical interaction indices."
    }
  ];

  const activeModel = models[selectedModelIdx];

  // Underwriter Threshold & Confusion Matrix Simulator
  // Total test set: 1000 records (500 actually positive [approved], 500 actually negative [declined])
  const getConfusionMatrix = (modelName: string, t: number) => {
    let tp0 = 446, tn0 = 468, fp0 = 32, fn0 = 50;
    if (modelName.includes("Decision Tree")) {
      tp0 = 425; tn0 = 446; fp0 = 54; fn0 = 75;
    } else if (modelName.includes("Logistic")) {
      tp0 = 399; tn0 = 426; fp0 = 74; fn0 = 101;
    }

    let tp = 0;
    let tn = 0;

    if (t <= 0.5) {
      const ratio = t / 0.5;
      tp = tp0 + Math.round(fn0 * (1 - ratio * ratio));
      tn = Math.round(tn0 * Math.pow(ratio, 1.2));
    } else {
      const ratio = (1 - t) / 0.5;
      tp = Math.round(tp0 * Math.pow(ratio, 1.2));
      tn = tn0 + Math.round(fp0 * (1 - ratio * ratio));
    }

    // Bound values safely
    tp = Math.max(0, Math.min(500, tp));
    tn = Math.max(0, Math.min(500, tn));
    const fn = 500 - tp;
    const fp = 500 - tn;

    const precision = tp + fp > 0 ? tp / (tp + fp) : 1.0;
    const recall = tp / 500;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const accuracy = (tp + tn) / 1000;

    return { tp, tn, fp, fn, precision, recall, f1, accuracy };
  };

  const sim = getConfusionMatrix(activeModel.name, threshold);

  // Generate continuous curve dataset for Recharts line plot
  const getChartData = (modelName: string) => {
    const points = [];
    for (let t = 0.05; t <= 0.95; t += 0.05) {
      const metrics = getConfusionMatrix(modelName, t);
      points.push({
        threshold: parseFloat(t.toFixed(2)),
        Precision: parseFloat((metrics.precision * 100).toFixed(1)),
        Recall: parseFloat((metrics.recall * 100).toFixed(1)),
        F1: parseFloat((metrics.f1 * 100).toFixed(1)),
      });
    }
    return points;
  };

  const chartData = getChartData(activeModel.name);

  // Custom high-fidelity tooltip for the threshold curve
  const CustomCurveTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#111e38]/95 text-white p-3.5 rounded-2xl border border-slate-750/80 shadow-xl backdrop-blur-md font-sans text-xs space-y-1">
          <p className="font-display font-bold text-amber-300">Threshold: {label}</p>
          {payload.map((item: any, idx: number) => (
            <div key={idx} className="flex items-center gap-2 justify-between">
              <span className="flex items-center gap-1.5 font-light">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.name}:
              </span>
              <strong className="font-mono text-white font-bold">{item.value}%</strong>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-fade-in font-sans text-slate-800">
      
      {/* Top Welcome Panel with interactive tabs */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-700 text-[10px] font-extrabold uppercase tracking-widest rounded-full">
            <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Underwriting Core Engine Benchmarks
          </div>
          <h2 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Machine Learning Model Arena</h2>
          <p className="text-slate-650 text-sm font-light leading-relaxed">
            Compare model performance indicators across diverse classifier pipelines. Interactively simulate the decision boundary threshold to inspect recall-precision tradeoffs and live confusion matrices in real time.
          </p>
        </div>
        
        {/* Metric Quick Card */}
        <div className="p-4 bg-gradient-to-br from-[#1e2e56] to-[#2b447e] text-white rounded-2xl flex items-center gap-4 shrink-0 shadow-md border border-[#1a2950]">
          <div className="h-10 w-10 bg-white/10 border border-white/15 rounded-xl flex items-center justify-center text-amber-300">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-amber-200 block font-bold">Champion System</span>
            <span className="block text-sm font-display font-extrabold text-white">Random Forest (91.4%)</span>
          </div>
        </div>
      </div>

      {/* Interactive Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {models.map((model, idx) => {
          const isSelected = selectedModelIdx === idx;
          const isChamp = idx === 0;
          return (
            <button
              key={idx}
              onClick={() => {
                setSelectedModelIdx(idx);
                setThreshold(0.50); // reset threshold to 0.50 upon model swap
              }}
              className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 relative cursor-pointer flex flex-col justify-between group h-48 hover:-translate-y-1 ${
                isSelected 
                  ? 'bg-amber-50/40 border-amber-500 shadow-sm shadow-amber-550/5' 
                  : 'bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md ${
                    isChamp 
                      ? 'bg-amber-100 text-amber-850 border border-amber-200 font-extrabold' 
                      : idx === 1 
                        ? 'bg-indigo-100 text-indigo-850 border border-indigo-200 font-bold' 
                        : 'bg-slate-100 text-slate-650 border border-slate-200'
                  }`}>
                    {isChamp ? "👑 Champion Model" : idx === 1 ? "🌿 Decision Tree" : "📈 Linear Baseline"}
                  </span>
                  
                  {/* Select status */}
                  <div className={`h-4 w-4 rounded-full border flex items-center justify-center transition-all ${
                    isSelected ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-300 bg-slate-50 group-hover:border-slate-400'
                  }`}>
                    {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />}
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-slate-900 text-base leading-tight">
                  {model.name}
                </h3>
                <p className="text-[11px] text-slate-500 font-light leading-snug line-clamp-3">
                  {model.description}
                </p>
              </div>

              {/* Bottom Micro Metrics Bar */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
                <div className="space-x-1">
                  <span className="text-slate-500">F1:</span>
                  <strong className="text-slate-800 font-bold">{(model.f1Score * 100).toFixed(1)}%</strong>
                </div>
                <div className="space-x-1">
                  <span className="text-slate-500">ROC AUC:</span>
                  <strong className="text-amber-700 font-bold">{(model.rocAuc * 100).toFixed(1)}%</strong>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Deep Dive Portal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Cutoff Threshold & Matrix Simulator (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-6 relative overflow-hidden">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-200 pb-4">
              <div className="space-y-0.5">
                <h3 className="font-display font-extrabold text-amber-750 text-base flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-amber-600" /> Decision Cutoff Threshold Simulator
                </h3>
                <p className="text-[11px] text-slate-500 font-light">
                  Adjust the probability score cutoff $\theta$ to dynamically fine-tune underwriting parameters.
                </p>
              </div>
              
              <div className="flex items-center gap-1.5 bg-[#1e2e56] text-amber-300 px-3 py-1 rounded-xl font-mono text-xs font-bold shadow-sm border border-[#1a2950]">
                <Percent className="w-3.5 h-3.5 text-amber-350" /> Threshold: {threshold.toFixed(2)}
              </div>
            </div>

            {/* Elegant slider selector */}
            <div className="space-y-3.5 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex justify-between text-xs text-slate-600 font-semibold">
                <span className="flex items-center gap-1"><Compass className="w-3.5 h-3.5 text-slate-500" /> High Approvals (Lenient)</span>
                <span className="flex items-center gap-1">Conservative (High Security) <Lock className="w-3.5 h-3.5 text-rose-500" /></span>
              </div>
              <input
                id="threshold-slider"
                type="range"
                min="0.05"
                max="0.95"
                step="0.05"
                value={threshold}
                onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>θ = 0.05</span>
                <span>θ = 0.25</span>
                <span className="text-amber-700 font-bold">θ = 0.50 (Default)</span>
                <span>θ = 0.75</span>
                <span>θ = 0.95</span>
              </div>
            </div>

            {/* Interactive Confusion Matrix Visual Grid */}
            <div className="space-y-4">
              <h4 className="text-xs font-display font-extrabold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                <Binary className="w-4 h-4 text-amber-600" /> Active Confusion Matrix (Live Simulation / N=1,000 cases)
              </h4>

              <div className="grid grid-cols-2 gap-4">
                
                {/* True Positive: Approved & Repayed */}
                <div className="p-4 bg-emerald-50/50 border border-emerald-250 rounded-2xl space-y-1.5 transition-all hover:bg-emerald-50 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 h-10 w-10 bg-emerald-500/10 rounded-bl-full flex items-center justify-center text-emerald-600 font-extrabold text-[10px] opacity-20 group-hover:opacity-40 transition-opacity">
                    TP
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> True Positives
                  </span>
                  <div>
                    <span className="text-2xl font-display font-black text-emerald-600 leading-none">{sim.tp}</span>
                    <span className="text-xs text-slate-500 font-mono font-medium block">{(sim.tp / 10).toFixed(1)}% Approved & Repayed</span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-light leading-snug">
                    Correct decisions: Applicants who successfully acquired loans and consistently repaid installments.
                  </p>
                </div>

                {/* False Positive: Approved & Defaulted */}
                <div className="p-4 bg-rose-50/50 border border-rose-250 rounded-2xl space-y-1.5 transition-all hover:bg-rose-50 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 h-10 w-10 bg-rose-500/10 rounded-bl-full flex items-center justify-center text-rose-600 font-extrabold text-[10px] opacity-20 group-hover:opacity-40 transition-opacity">
                    FP
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-rose-700 flex items-center gap-1.5">
                    <XCircle className="w-3.5 h-3.5" /> False Positives
                  </span>
                  <div>
                    <span className="text-2xl font-display font-black text-rose-600 leading-none">{sim.fp}</span>
                    <span className="text-xs text-slate-500 font-mono font-medium block">{(sim.fp / 10).toFixed(1)}% Credit Defaults!</span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-light leading-snug">
                    Underwriting failures: Unsafe users who defaulted. Costs the institution 3-4x of revenue.
                  </p>
                </div>

                {/* False Negative: Declined & Active Repayer */}
                <div className="p-4 bg-amber-50/50 border border-amber-250 rounded-2xl space-y-1.5 transition-all hover:bg-amber-50 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 h-10 w-10 bg-amber-500/10 rounded-bl-full flex items-center justify-center text-amber-600 font-extrabold text-[10px] opacity-20 group-hover:opacity-40 transition-opacity">
                    FN
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" /> False Negatives
                  </span>
                  <div>
                    <span className="text-2xl font-display font-black text-amber-600 leading-none">{sim.fn}</span>
                    <span className="text-xs text-slate-500 font-mono font-medium block">{(sim.fn / 10).toFixed(1)}% Lost Opportunity</span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-light leading-snug">
                    Conservative rejections: Reliable users declined mistakenly. Represents a minor lost opportunity cost.
                  </p>
                </div>

                {/* True Negative: Declined & High Risk */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1.5 transition-all hover:bg-slate-100/70 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 h-10 w-10 bg-slate-200/20 rounded-bl-full flex items-center justify-center text-slate-500 font-extrabold text-[10px] opacity-20 group-hover:opacity-40 transition-opacity">
                    TN
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> True Negatives
                  </span>
                  <div>
                    <span className="text-2xl font-display font-black text-slate-700 leading-none">{sim.tn}</span>
                    <span className="text-xs text-slate-500 font-mono font-medium block">{(sim.tn / 10).toFixed(1)}% Defaults Averted</span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-light leading-snug">
                    Safe rejections: Delinquent applications correctly blocks. Protects asset liquidity index.
                  </p>
                </div>

              </div>
            </div>

            {/* Live Metrics Under Selected Threshold */}
            <div className="pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-250">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-550 font-bold">Accuracy</span>
                  <span className="font-mono text-sm font-extrabold text-slate-800">{(sim.accuracy * 100).toFixed(1)}%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-250">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-550 font-bold">Precision</span>
                  <span className="font-mono text-sm font-extrabold text-indigo-700">{(sim.precision * 100).toFixed(1)}%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-250">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-550 font-bold">Recall (TPR)</span>
                  <span className="font-mono text-sm font-extrabold text-emerald-700">{(sim.recall * 100).toFixed(1)}%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl text-center border border-slate-250">
                  <span className="block text-[9px] uppercase tracking-wider text-slate-550 font-bold">F1 Score</span>
                  <span className="font-mono text-sm font-extrabold text-amber-700">{(sim.f1 * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Calibration Curve and Model Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Precision-Recall-F1 Tradeoff Curve */}
          <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4 relative">
            <div className="space-y-0.5">
              <h3 className="font-display font-extrabold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-amber-500" /> Metric Calibration Curve
              </h3>
              <p className="text-[10px] text-slate-500 font-light">
                Tradeoffs of Precision (security) vs Recall (conversion) across all score cutoffs.
              </p>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ left: -15, right: 10, top: 10, bottom: 5 }}>
                  <defs>
                    <linearGradient id="f1CurveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="threshold" stroke="#64748b" fontSize={9} />
                  <YAxis stroke="#64748b" fontSize={9} domain={[0, 100]} />
                  <Tooltip content={<CustomCurveTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: 9.5, paddingTop: 6 }} />
                  
                  {/* F1 Area */}
                  <Area type="monotone" dataKey="F1" stroke="#f59e0b" strokeWidth={1.5} fillOpacity={1} fill="url(#f1CurveGrad)" name="F1 Score" />
                  
                  {/* Lines */}
                  <Line type="monotone" dataKey="Precision" stroke="#3b82f6" strokeWidth={2} dot={false} name="Precision" />
                  <Line type="monotone" dataKey="Recall" stroke="#10b981" strokeWidth={2} dot={false} name="Recall" />
                  
                  {/* Dynamic Vertical indicator for current threshold slider */}
                  <ReferenceLine x={threshold} stroke="#d97706" strokeWidth={1.5} strokeDasharray="4 4" label={{ value: `θ = ${threshold.toFixed(2)}`, fill: '#d97706', fontSize: 8.5, position: 'top' }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Parameters & Setup Details */}
          <div className="glass-panel p-6 rounded-3xl shadow-sm space-y-4">
            <h4 className="font-display font-extrabold text-amber-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" /> Classifier Parameters
            </h4>

            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-2 flex justify-between">
                <span className="text-slate-500 font-light">Validation Method:</span>
                <span className="font-mono text-slate-800 font-semibold">Stratified 5-Fold Cross-Validation</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-500 font-light">Scaling Algorithm:</span>
                <span className="font-mono text-slate-800 font-semibold">
                  {selectedModelIdx === 2 ? 'StandardScaler (z-score)' : 'N/A (Tree-invariant)'}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-500 font-light">Optimal Split Criteria:</span>
                <span className="font-mono text-slate-800 font-semibold">
                  {selectedModelIdx === 2 ? 'L2 Regularization (C=1.0)' : 'Gini Impurity index'}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-500 font-light">Ensemble Estimators:</span>
                <span className="font-mono text-slate-800 font-semibold">
                  {selectedModelIdx === 0 ? 'n_estimators = 250 trees' : 'Single Tree'}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-500 font-light">Max Leaf Depth:</span>
                <span className="font-mono text-slate-800 font-semibold">
                  {selectedModelIdx === 0 ? 'max_depth = 12 layers' : selectedModelIdx === 1 ? 'max_depth = 6 layers' : 'Unconstrained'}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Feature Importance Panel (Unchanged logically but fully restyled into high fidelity) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Feature Importance Chart */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-4">
          <div className="space-y-0.5">
            <h3 className="font-display font-extrabold text-slate-900 flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-amber-500" /> Random Forest Feature Weightings
            </h3>
            <p className="text-[11px] text-slate-500 font-light leading-relaxed">
              Relative weights assigned by the final Random Forest classifier. Active employment duration stands out as the single most critical underwriter signifier for credit card approvals.
            </p>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportances} layout="vertical" margin={{ left: -10, right: 15, top: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="importanceGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.95}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.85}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" fontSize={9.5} domain={[0, 0.3]} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={9} width={135} />
                <Tooltip formatter={(value) => `${((value as number) * 100).toFixed(1)}%`} />
                <Bar dataKey="value" fill="url(#importanceGrad)" radius={[0, 6, 6, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Calibration Definitions */}
        <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-display font-extrabold text-amber-750 text-sm uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500" /> Calibration Intelligence
            </h3>
            
            <div className="space-y-4 text-xs leading-relaxed text-slate-700">
              <div className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 font-extrabold shrink-0 flex items-center justify-center text-[10px]">F1</span>
                <div>
                  <span className="font-display font-bold text-slate-800 text-xs">F1 Score Optimization:</span> 
                  <p className="font-light mt-0.5 leading-relaxed text-slate-550 text-[11px]">
                    Harmonizes precision and recall. Critical because approving a credit-risky user (False Positive) is far more expensive than rejecting a valid user (False Negative).
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <span className="w-5 h-5 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold shrink-0 flex items-center justify-center text-[10px]">RC</span>
                <div>
                  <span className="font-display font-bold text-slate-800 text-xs">ROC AUC Boundary:</span> 
                  <p className="font-light mt-0.5 leading-relaxed text-slate-550 text-[11px]">
                    Scores above 0.85 imply an excellent diagnostic separation capacity. The Random Forest model isolates bad credit defaults at extremely high confidence coefficients.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex gap-2.5 items-start">
            <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-600 leading-normal font-light">
              <strong>Serialization details:</strong> The classifier core is fully compiled and serialized to optimize runtime evaluation latency, preserving hyper-parameter tuning and category mappings.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
