import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Activity, Cpu, Info, CheckCircle2 } from 'lucide-react';

export const RiskPredictionPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Disease Risk Prediction & SHAP Explainability"
        description="Predict risk levels for common metabolic and cardiovascular conditions with explainable AI feature importances (Owned by Gopi)."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1" title="Select Risk Model">
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Target Disease</label>
              <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200">
                <option value="cardiovascular">Cardiovascular Disease</option>
                <option value="diabetes">Diabetes Type-2</option>
                <option value="kidney">Chronic Kidney Disease</option>
                <option value="stroke">Stroke Risk</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Age</label>
              <input type="number" defaultValue={45} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Blood Pressure (Systolic/Diastolic)</label>
              <input type="text" defaultValue="120/80" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Fasting Glucose (mg/dL)</label>
              <input type="number" defaultValue={95} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
            </div>

            <Button icon={Cpu} className="w-full">Run Risk Assessment</Button>
          </form>
        </Card>

        <Card className="lg:col-span-2" title="Assessment Output & Explainable AI Scaffold">
          <div className="space-y-4">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Cardiovascular Risk Level</p>
                <p className="text-xl font-bold text-teal-400 mt-0.5">Low Risk Probability (12%)</p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold">
                Normal Baseline
              </span>
            </div>

            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/60">
              <h4 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
                <Info className="w-4 h-4 text-teal-400" /> SHAP Feature Impact Architecture
              </h4>
              <p className="text-xs text-slate-400 mb-3">
                When ML training (Phase 3) is integrated by Gopi, this section will render interactive SHAP waterfall and bar plots detailing feature contribution values.
              </p>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between items-center bg-slate-800 p-2 rounded">
                  <span>Systolic Blood Pressure</span>
                  <span className="text-teal-400 font-mono">+0.04 SHAP</span>
                </div>
                <div className="flex justify-between items-center bg-slate-800 p-2 rounded">
                  <span>BMI (Body Mass Index)</span>
                  <span className="text-teal-400 font-mono">+0.02 SHAP</span>
                </div>
                <div className="flex justify-between items-center bg-slate-800 p-2 rounded">
                  <span>Age Indicator</span>
                  <span className="text-teal-400 font-mono">+0.01 SHAP</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RiskPredictionPage;
