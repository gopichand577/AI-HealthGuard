import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { FileText, Upload, AlertCircle, FileCheck } from 'lucide-react';

export const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Medical Report Analysis (OCR & Lab Parsing)"
        description="Upload PDF or scanned laboratory diagnostic reports for automated text extraction and abnormality detection (Owned by Sai)."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1" title="Upload Diagnostic Report">
          <div className="border-2 border-dashed border-slate-700 hover:border-teal-500 rounded-xl p-6 text-center space-y-3 cursor-pointer transition-colors">
            <Upload className="w-8 h-8 text-teal-400 mx-auto" />
            <div>
              <p className="text-sm font-medium text-slate-200">Click to upload report</p>
              <p className="text-xs text-slate-400 mt-1">Supports PDF, PNG, JPG (Max 10MB)</p>
            </div>
            <input type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" />
          </div>
          <Button icon={Upload} className="w-full mt-4">Process Report OCR</Button>
        </Card>

        <Card className="lg:col-span-2" title="Parsed Report Indicators Scaffold">
          <div className="space-y-4">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-teal-400" />
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Comprehensive Metabolic Panel.pdf</h4>
                  <p className="text-xs text-slate-400">Uploaded 2 days ago</p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-teal-500/10 text-teal-400 border border-teal-500/20 rounded-full text-xs font-medium">
                Parsed Successfully
              </span>
            </div>

            <div className="border border-slate-700/60 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-700/60">
                  <tr>
                    <th className="p-3">Test Metric</th>
                    <th className="p-3">Extracted Value</th>
                    <th className="p-3">Reference Range</th>
                    <th className="p-3">Status Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  <tr>
                    <td className="p-3 font-medium">Fasting Blood Glucose</td>
                    <td className="p-3 font-mono">92 mg/dL</td>
                    <td className="p-3 text-slate-400">70 - 99 mg/dL</td>
                    <td className="p-3 text-emerald-400 font-medium">Normal</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-medium">Total Cholesterol</td>
                    <td className="p-3 font-mono text-amber-300">210 mg/dL</td>
                    <td className="p-3 text-slate-400">&lt; 200 mg/dL</td>
                    <td className="p-3 text-amber-400 font-medium">Slightly High</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;
