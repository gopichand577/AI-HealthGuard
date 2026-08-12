import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'An unexpected error occurred while processing your request.',
  onRetry
}) => {
  return (
    <div className="bg-rose-950/30 border border-rose-800/50 rounded-xl p-6 text-center space-y-4 max-w-md mx-auto my-6">
      <div className="inline-flex p-3 bg-rose-900/40 rounded-full text-rose-400">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <div>
        <h4 className="text-lg font-semibold text-rose-200">{title}</h4>
        <p className="text-sm text-rose-300/80 mt-1">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-rose-800 hover:bg-rose-700 text-rose-100 rounded-lg text-sm font-medium transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorState;
