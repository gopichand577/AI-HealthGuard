import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Users, AlertTriangle, FileText, Activity, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DoctorDashboardPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctor Clinical Dashboard"
        description="Overview of assigned patients, abnormal diagnostic alerts, and AI-assisted case reviews."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-teal-500/30">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Patients</span>
            <Users className="w-5 h-5 text-teal-400" />
          </div>
          <p className="text-2xl font-bold text-slate-100 mt-3">24 Active</p>
          <p className="text-xs text-slate-400 mt-1">Assigned to clinic</p>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">High Risk Flags</span>
            <AlertTriangle className="w-5 h-5 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-amber-400 mt-3">2 Patients</p>
          <p className="text-xs text-amber-300/80 mt-1">Requires review</p>
        </Card>

        <Card className="bg-gradient-to-br from-slate-800 to-slate-900">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Reports</span>
            <FileText className="w-5 h-5 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-slate-100 mt-3">5 Reports</p>
          <p className="text-xs text-slate-400 mt-1">OCR parsed ready</p>
        </Card>
      </div>

      <Card title="Recent Patient Case Summaries">
        <div className="border border-slate-700/60 rounded-xl overflow-hidden mt-2">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-700/60">
              <tr>
                <th className="p-3">Patient Name</th>
                <th className="p-3">Gender / Age</th>
                <th className="p-3">Risk Assessment</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              <tr>
                <td className="p-3 font-medium">John Doe</td>
                <td className="p-3">Male, 45</td>
                <td className="p-3 text-emerald-400 font-medium">Low Risk (12%)</td>
                <td className="p-3">
                  <Link to="/doctor/patient/1">
                    <Button size="sm" variant="outline" icon={ArrowRight}>View Case</Button>
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-medium">Jane Smith</td>
                <td className="p-3">Female, 62</td>
                <td className="p-3 text-amber-400 font-medium">Moderate Risk (48%)</td>
                <td className="p-3">
                  <Link to="/doctor/patient/2">
                    <Button size="sm" variant="outline" icon={ArrowRight}>View Case</Button>
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default DoctorDashboardPage;
