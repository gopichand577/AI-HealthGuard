import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Users, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DoctorPatientsPage = () => {
  const patients = [
    { id: 1, name: 'John Doe', age: 45, gender: 'Male', bloodType: 'O+', lastVisit: '2026-08-01', risk: 'Low' },
    { id: 2, name: 'Jane Smith', age: 62, gender: 'Female', bloodType: 'A+', lastVisit: '2026-08-10', risk: 'Moderate' },
    { id: 3, name: 'Robert Johnson', age: 58, gender: 'Male', bloodType: 'B-', lastVisit: '2026-07-28', risk: 'High' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patient Roster"
        description="Search and view comprehensive patient clinical files."
      />

      <Card>
        <div className="mb-4 relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search patient name, ID or blood type..."
            className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200"
          />
        </div>

        <div className="border border-slate-700/60 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-700/60">
              <tr>
                <th className="p-3">Patient Name</th>
                <th className="p-3">Age / Gender</th>
                <th className="p-3">Blood Type</th>
                <th className="p-3">Last Visit</th>
                <th className="p-3">AI Risk Level</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {patients.map((p) => (
                <tr key={p.id}>
                  <td className="p-3 font-medium text-slate-100">{p.name}</td>
                  <td className="p-3">{p.age} / {p.gender}</td>
                  <td className="p-3 font-mono">{p.bloodType}</td>
                  <td className="p-3 text-slate-400">{p.lastVisit}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full font-medium ${
                      p.risk === 'High' ? 'bg-rose-500/10 text-rose-400' :
                      p.risk === 'Moderate' ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      {p.risk}
                    </span>
                  </td>
                  <td className="p-3">
                    <Link to={`/doctor/patient/${p.id}`}>
                      <Button size="sm" variant="outline" icon={ArrowRight}>Details</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default DoctorPatientsPage;
