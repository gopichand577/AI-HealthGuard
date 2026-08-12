import React from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import { Sparkles, Heart, Utensils, Activity } from 'lucide-react';

export const RecommendationsPage = () => {
  const recommendations = [
    {
      category: 'Lifestyle',
      icon: Activity,
      title: 'Maintain Moderate Aerobic Activity',
      description: 'Engage in 30 minutes of brisk walking or light exercise 5 days a week to support cardiovascular health.',
      priority: 'High'
    },
    {
      category: 'Dietary',
      icon: Utensils,
      title: 'Sodium & Refined Sugar Balance',
      description: 'Incorporate whole grains, leafy greens, and reduce processed sodium intake based on recent blood panel.',
      priority: 'Medium'
    },
    {
      category: 'Preventative Care',
      icon: Heart,
      title: 'Annual Metabolic Screening',
      description: 'Schedule routine lipid and fasting blood sugar follow-up within 6 months.',
      priority: 'Low'
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Personalized Health Recommendations"
        description="Tailored lifestyle, dietary, and preventive care guidance derived from multimodal health profiles (Owned by Meghana)."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendations.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Card key={idx} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="p-2 bg-teal-500/10 text-teal-400 rounded-lg border border-teal-500/20">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="px-2.5 py-0.5 bg-slate-700 text-slate-300 rounded-full text-xs font-medium">
                    {item.priority} Priority
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-100 mb-1">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-700/60 text-xs text-teal-400 font-medium flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> {item.category} Insight
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendationsPage;
