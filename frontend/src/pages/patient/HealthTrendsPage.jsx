import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

export const HealthTrendsPage = () => {
  const sampleData = [
    { month: 'Jan', heartRate: 74, bloodGlucose: 98, sysBP: 124 },
    { month: 'Feb', heartRate: 72, bloodGlucose: 95, sysBP: 122 },
    { month: 'Mar', heartRate: 75, bloodGlucose: 96, sysBP: 120 },
    { month: 'Apr', heartRate: 71, bloodGlucose: 92, sysBP: 118 },
    { month: 'May', heartRate: 70, bloodGlucose: 94, sysBP: 120 },
    { month: 'Jun', heartRate: 72, bloodGlucose: 90, sysBP: 119 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Health History & Trend Visualization"
        description="Track physiological vitals over time using interactive Recharts visualization components."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Heart Rate & Systolic BP History (6 Months)">
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="heartRate" name="Heart Rate (BPM)" stroke="#f43f5e" strokeWidth={2} />
                <Line type="monotone" dataKey="sysBP" name="Systolic BP (mmHg)" stroke="#14b8a6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Fasting Glucose Progression (mg/dL)">
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sampleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="bloodGlucose" name="Fasting Glucose" stroke="#6366f1" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HealthTrendsPage;
