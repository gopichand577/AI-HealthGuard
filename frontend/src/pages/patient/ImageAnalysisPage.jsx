import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Image as ImageIcon, Upload, Eye, EyeOff } from 'lucide-react';

export const ImageAnalysisPage = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Medical Image Analysis & Grad-CAM Visualization"
        description="Deep learning vision model analysis for X-rays and diagnostic scans with attention map overlays (Owned by Sai)."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1" title="Upload Scan Image">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Scan Type</label>
              <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200">
                <option>Chest X-Ray</option>
                <option>CT Scan</option>
                <option>MRI Image</option>
              </select>
            </div>

            <div className="border-2 border-dashed border-slate-700 hover:border-teal-500 rounded-xl p-6 text-center space-y-3 cursor-pointer">
              <ImageIcon className="w-8 h-8 text-teal-400 mx-auto" />
              <p className="text-xs text-slate-300">Drag & drop diagnostic scan image</p>
            </div>

            <Button icon={Upload} className="w-full">Run Vision Model & Grad-CAM</Button>
          </div>
        </Card>

        <Card className="lg:col-span-2" title="Vision Model & Heatmap Viewer Scaffold">
          <div className="space-y-4">
            <div className="p-4 bg-slate-900 rounded-xl border border-slate-700/60 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Scan Status</p>
                <p className="text-sm font-semibold text-slate-200">Sample Chest X-Ray Ready</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" icon={Eye}>Original</Button>
                <Button size="sm" variant="primary" icon={EyeOff}>Grad-CAM Heatmap</Button>
              </div>
            </div>

            <div className="h-64 bg-slate-900 border border-slate-700/60 rounded-xl flex items-center justify-center text-center p-6">
              <div className="space-y-2 text-slate-400">
                <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-sm">Image vision preview container</p>
                <p className="text-xs text-slate-500">Grad-CAM overlay will highlight visual attention regions once PyTorch model is loaded (Phase 5).</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ImageAnalysisPage;
