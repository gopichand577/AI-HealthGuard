import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Activity, FileText, Image as ImageIcon, Bot, Stethoscope, ArrowRight, UserCheck } from 'lucide-react';
import Button from '../../components/common/Button';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Header Bar */}
      <header className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/10 rounded-xl text-teal-400 border border-teal-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <span className="font-bold text-lg text-slate-100">AI HealthGuard</span>
        </div>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="outline" size="sm">Sign In</Button>
          </Link>
          <Link to="/patient/dashboard">
            <Button variant="primary" size="sm">Patient Portal</Button>
          </Link>
          <Link to="/doctor/dashboard">
            <Button variant="secondary" size="sm">Doctor Portal</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 py-16 text-center space-y-8 flex-1 flex flex-col justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 border border-teal-500/20 rounded-full text-xs font-semibold text-teal-400 mx-auto">
          Multimodal AI Healthcare Platform Scaffold
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-100 leading-tight">
          Next-Generation AI-Assisted <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400">
            Healthcare & Diagnostics
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-base text-slate-400 leading-relaxed">
          AI HealthGuard aggregates disease risk prediction, explainable AI (SHAP), medical report OCR, vision scan analysis (Grad-CAM), and RAG-driven health assistance into a single unified platform.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link to="/patient/dashboard">
            <Button size="lg" icon={ArrowRight}>Explore Patient Portal</Button>
          </Link>
          <Link to="/doctor/dashboard">
            <Button size="lg" variant="outline" icon={UserCheck}>Doctor Workspace</Button>
          </Link>
        </div>

        {/* Multimodal Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-12">
          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
            <Activity className="w-6 h-6 text-teal-400" />
            <h3 className="text-base font-semibold text-slate-200">Explainable AI Risk Engine</h3>
            <p className="text-xs text-slate-400">Tabular disease risk assessment with SHAP feature contribution charts (Gopi).</p>
          </div>

          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
            <FileText className="w-6 h-6 text-indigo-400" />
            <h3 className="text-base font-semibold text-slate-200">Report OCR & Vision Scan</h3>
            <p className="text-xs text-slate-400">PDF lab report parsing & Grad-CAM computer vision heatmap overlays (Sai).</p>
          </div>

          <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-xl space-y-2">
            <Bot className="w-6 h-6 text-emerald-400" />
            <h3 className="text-base font-semibold text-slate-200">RAG Assistant & Triage</h3>
            <p className="text-xs text-slate-400">FAISS document retrieval assistant & clinical symptom urgency classifier (Meghana).</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-4 border-t border-slate-800 text-center text-xs text-slate-500">
        AI HealthGuard Educational & Research Prototype © 2026. Built by Gopi, Sai, & Meghana.
      </footer>
    </div>
  );
};

export default HomePage;
