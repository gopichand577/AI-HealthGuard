import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Activity, Heart, ShieldCheck, FileText, Bot, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PatientDashboardPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Patient Overview Dashboard"
        description="Welcome back. Here is your current health status summary and AI diagnostic insights."
        action={
          <Link to="/patient/triage">
            <Button icon={Activity}>Start Symptom Triage</Button>
          </Link>
        }
      />

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-teal-500/30">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Overall Risk Score</span>
            <Activity className="w-5 h-5 text-teal-400" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-teal-400">Low Risk</p>
            <p className="text-xs text-slate-400 mt-1">Based on latest lab & vitals</p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Heart Rate</span>
            <Heart className="w-5 h-5 text-rose-400" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-slate-100">72 <span className="text-sm font-normal text-slate-400">BPM</span></p>
            <p className="text-xs text-emerald-400 mt-1">Normal Range</p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Medical Reports</span>
            <FileText className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-slate-100">3 Reports</p>
            <p className="text-xs text-slate-400 mt-1">1 report uploaded recently</p>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">AI Assistant</span>
            <Bot className="w-5 h-5 text-teal-400" />
          </div>
          <div className="mt-3">
            <p className="text-2xl font-bold text-slate-100">Active</p>
            <p className="text-xs text-slate-400 mt-1">RAG knowledge base ready</p>
          </div>
        </Card>
      </div>

      {/* Feature Modules Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Disease Risk Prediction (Gopi)" subtitle="Tabular AI Risk Models & SHAP Explainability">
          <p className="text-sm text-slate-300 mb-4">
            Evaluate multi-factor risk scores and view feature importance visualizations powered by explainable AI algorithms.
          </p>
          <Link to="/patient/risk-prediction">
            <Button variant="outline" size="sm" icon={ArrowUpRight}>
              Open Risk Assessment
            </Button>
          </Link>
        </Card>

        <Card title="Diagnostic Report & Image Analysis (Sai)" subtitle="PDF OCR & Computer Vision Grad-CAM">
          <p className="text-sm text-slate-300 mb-4">
            Upload lab reports to flag out-of-range indicators or submit diagnostic scans for visual attention overlay generation.
          </p>
          <div className="flex gap-3">
            <Link to="/patient/reports">
              <Button variant="outline" size="sm">Reports</Button>
            </Link>
            <Link to="/patient/image-analysis">
              <Button variant="outline" size="sm">Image Vision</Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Medical Safety Banner */}
      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-amber-300/90 leading-relaxed">
          <strong className="text-amber-200">Medical Safety Notice:</strong> AI HealthGuard is an educational/research prototype. AI outputs and risk predictions are generated for informational assistance only and must never replace professional healthcare diagnosis or treatment.
        </p>
      </div>
    </div>
  );
};

export default PatientDashboardPage;
