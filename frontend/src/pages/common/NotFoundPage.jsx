import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, Home } from 'lucide-react';
import Button from '../../components/common/Button';

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-6 text-center space-y-4">
      <div className="p-4 bg-slate-900 border border-slate-800 rounded-full text-teal-400">
        <FileQuestion className="w-12 h-12" />
      </div>
      <h1 className="text-3xl font-extrabold text-slate-100">404 - Page Not Found</h1>
      <p className="text-sm text-slate-400 max-w-md">
        The requested healthcare route or page does not exist in the AI HealthGuard platform.
      </p>
      <Link to="/">
        <Button icon={Home}>Return to Home</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
