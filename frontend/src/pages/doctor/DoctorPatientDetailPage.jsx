import React from 'react';
import { useParams } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import { User, Activity, FileText, Image as ImageIcon, Sparkles } from 'lucide-react';

export const DoctorPatientDetailPage = () => {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Patient Clinical Record #${id || '1'}`}
        description="Detailed multimodal diagnostic findings, OCR reports, vision scan attention maps, and AI risk scores."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1" title="Patient Overview">
          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex justify-between border-b border-slate-700/60 pb-2">
              <span className="text-slate-400">Name</span>
              <span className="font-semibold text-slate-100">John Doe</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/60 pb-2">
              <span className="text-slate-400">Age / Gender</span>
              <span>45 / Male</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/60 pb-2">
              <span className="text-slate-400">Blood Type</span>
              <span className="font-mono">O+</span>
            </div>
            <div className="flex justify-between border-b border-slate-700/60 pb-2">
              <span className="text-slate-400">Known Allergies</span>
              <span className="text-amber-300">Penicillin</span>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2" title="Multimodal AI Diagnostic Summary Scaffold">
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-400" />
                <span className="font-semibold text-slate-200">SHAP Risk Breakdown</span>
              </div>
              <span className="text-teal-400 font-mono">12% Low Risk</span>
            </div>

            <div className="p-3 bg-slate-900 rounded-lg border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span className="font-semibold text-slate-200">Parsed Lab Report (OCR)</span>
              </div>
              <span className="text-slate-400">1 Out-of-range Flag</span>
            </div>

            <div className="p-3 bg-slate-900 rounded-lg border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-rose-400" />
                <span className="font-semibold text-slate-200">Grad-CAM Chest Scan</span>
              </div>
              <span className="text-slate-400">Normal lung fields</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DoctorPatientDetailPage;
