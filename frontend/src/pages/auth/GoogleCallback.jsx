import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const GoogleCallback = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { googleLogin } = useAuth();
  const [error, setError] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      const searchParams = new URLSearchParams(location.search);
      const code = searchParams.get('code');
      const authError = searchParams.get('error');

      if (authError) {
        setError(`Google authentication error: ${authError}`);
        setTimeout(() => navigate('/login'), 2500);
        return;
      }

      if (!code) {
        setError('No authorization code received from Google.');
        setTimeout(() => navigate('/login'), 2500);
        return;
      }

      try {
        const data = await googleLogin({ code });
        const userRole = data.user?.role;
        if (userRole === 'DOCTOR') {
          navigate('/doctor/dashboard', { replace: true });
        } else {
          navigate('/patient/dashboard', { replace: true });
        }
      } catch (err) {
        const detail = err.response?.data?.detail || 'Google sign-in failed. Please try again.';
        setError(detail);
        setTimeout(() => navigate('/login'), 2500);
      }
    };

    handleCallback();
  }, [location, googleLogin, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#12a39d] via-[#109590] to-[#0c706c] flex items-center justify-center p-4 font-sans text-slate-800">
      <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-md w-full text-center space-y-4">
        {error ? (
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Authentication Failed</h2>
            <p className="text-xs text-rose-600 font-medium">{error}</p>
            <p className="text-xs text-slate-400">Redirecting back to login...</p>
          </div>
        ) : (
          <div className="space-y-3 py-4">
            <Loader2 className="w-10 h-10 text-[#14b8a6] animate-spin mx-auto" />
            <h2 className="text-lg font-bold text-slate-900">Completing Google Sign-In</h2>
            <p className="text-xs text-slate-500">Please wait while we verify your Google account...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoogleCallback;
