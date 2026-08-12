import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loading = ({ text = 'Loading AI HealthGuard...', fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-3">
      <Loader2 className="w-10 h-10 text-teal-400 animate-spin" />
      <p className="text-sm font-medium text-slate-300 animate-pulse">{text}</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default Loading;
