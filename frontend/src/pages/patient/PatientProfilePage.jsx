import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { User, Phone, MapPin, Heart, AlertCircle, Save } from 'lucide-react';

export const PatientProfilePage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Patient Profile & Health Details"
        description="Manage personal details, medical history, emergency contacts, and blood baseline information."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 text-center py-6">
          <div className="w-20 h-20 bg-teal-600/20 text-teal-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-500/30">
            <User className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-bold text-slate-100">John Doe</h2>
          <p className="text-sm text-slate-400">Patient ID: #PAT-2026-0812</p>
          <div className="mt-4 pt-4 border-t border-slate-700/60 text-xs text-slate-400 space-y-2 text-left">
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-teal-400" /> +1 (555) 234-5678</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-teal-400" /> New York, NY</p>
          </div>
        </Card>

        <Card className="lg:col-span-2" title="Health Baseline Profile">
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Height (cm)</label>
                <input type="number" defaultValue={175} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Weight (kg)</label>
                <input type="number" defaultValue={70} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Blood Type</label>
                <input type="text" defaultValue="O+" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Date of Birth</label>
                <input type="date" defaultValue="1990-05-15" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Known Allergies</label>
              <textarea rows={2} defaultValue="Penicillin" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Medical Conditions</label>
              <textarea rows={2} defaultValue="Mild Asthma" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200" />
            </div>

            <Button icon={Save}>Save Profile Updates</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default PatientProfilePage;
