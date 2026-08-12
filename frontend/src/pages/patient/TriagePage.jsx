import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Stethoscope, AlertTriangle, ShieldCheck } from 'lucide-react';

export const TriagePage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Symptom Triage & Urgency Classifier"
        description="Clinical rules and symptom NLP classifier to assess care priority (Emergency, Urgent, Routine, Self-care) (Owned by Meghana)."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1" title="Enter Primary Symptoms">
          <form className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Describe your symptoms</label>
              <textarea
                rows={4}
                placeholder="Describe onset, duration, and severity (e.g. mild headache for 2 days)..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Severity Scale (1 to 10)</label>
              <input type="range" min="1" max="10" defaultValue="3" className="w-full accent-teal-500" />
            </div>

            <Button icon={Stethoscope} className="w-full">Evaluate Triage Level</Button>
          </form>
        </Card>

        <Card className="lg:col-span-2" title="Triage Assessment Scaffold">
          <div className="space-y-4">
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-400 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-200">Suggested Priority: Routine / Self-Care</h4>
                <p className="text-xs text-emerald-300/80 mt-0.5">
                  No immediate emergency red flags detected. Maintain hydration and schedule routine consultation if symptoms persist.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/60 text-xs text-slate-400 space-y-2">
              <p className="font-semibold text-slate-200">Clinical Triage Rules Engine (Phase 7)</p>
              <p>Red-flag rule evaluation and NLP symptom extraction will classify severity into standard triage buckets: Emergency, Urgent, Routine, or Self-care.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TriagePage;
