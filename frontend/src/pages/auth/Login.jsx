import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Activity, Lock, Mail, AlertCircle, Loader2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const from = location.state?.from?.pathname || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email address and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await login(email, password);
      const userRole = data.user?.role;

      if (from) {
        navigate(from, { replace: true });
      } else if (userRole === 'DOCTOR') {
        navigate('/doctor/dashboard', { replace: true });
      } else {
        navigate('/patient/dashboard', { replace: true });
      }
    } catch (err) {
      const detail = err.response?.data?.detail || 'Authentication failed. Please check your credentials.';
      setError(detail);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen w-screen max-h-screen max-w-full overflow-hidden bg-gradient-to-br from-[#12a39d] via-[#109590] to-[#0c706c] flex items-center justify-center p-3 sm:p-4 lg:p-6 font-sans antialiased text-slate-800 relative">
      {/* Background Abstract Decorative Shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-teal-300/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-[#074744]/30 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 rounded-full border-[30px] border-white/10 pointer-events-none" />

      {/* Main Authentication Card - Viewport Bounded (100vh) */}
      <div className="relative z-10 w-full max-w-4xl max-h-[calc(100vh-1.5rem)] lg:max-h-[560px] bg-white rounded-[28px] lg:rounded-[32px] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto">

        {/* LEFT COLUMN: Existing Login Form */}
        <div className="lg:col-span-6 p-5 sm:p-7 lg:p-8 flex flex-col justify-between bg-white overflow-y-auto lg:overflow-visible">
          <div>
            {/* Logo / Brand Header */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-teal-50 flex items-center justify-center text-[#14b8a6] border border-teal-100 shadow-sm">
                <Activity className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-lg font-extrabold text-slate-900 tracking-tight">AI HealthGuard</span>
            </div>

            {/* Title & Subtitle */}
            <div className="mb-3.5">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-0.5">Welcome Back!</h1>
              <p className="text-xs font-medium text-slate-500">Enter your email and password to access your portal.</p>
            </div>

            {/* Error Notification */}
            {error && (
              <div className="mb-3 p-2.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 font-medium">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span className="line-clamp-2">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1 ml-1">
                  <label className="block text-xs font-semibold text-slate-700">Password</label>
                  <button type="button" tabIndex="-1" className="text-[11px] font-semibold text-[#14b8a6] hover:underline">
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-10 pr-10 py-2 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
                    required
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                    tabIndex="-1"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 bg-[#42bfbb] hover:bg-[#34aba7] active:scale-[0.99] text-white font-bold py-2.5 sm:py-3 px-5 rounded-full shadow-md shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            {/* Social Divider */}
            <div className="relative my-3 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200/80" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-semibold uppercase text-slate-400 tracking-wider">OR</span>
            </div>

            {/* Continue with Google Button (UI ONLY Element) */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 rounded-full py-2.5 px-4 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.99]"
            >
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.1 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 10.8 0 12s.7 2.3 1.9 4.7l3.7-2.9z" />
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.1-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z" />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          {/* Footer Link */}
          <div className="mt-3.5 pt-2.5 border-t border-slate-100 text-center text-xs font-medium text-slate-500">
            Don't have account?{' '}
            <Link to="/register" className="text-[#14b8a6] hover:text-[#0d9488] font-bold hover:underline transition-colors">
              Register Now
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Healthcare Visual / Branding */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#c8ede9] via-[#b6e8e3] to-[#a2e0d9] relative hidden sm:flex flex-col justify-between overflow-hidden p-6 lg:p-8">
          {/* Abstract Subtle Medical Cross Background Grid */}
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#0d9488_1.5px,transparent_1.5px)] [background-size:18px_18px]" />

          {/* Abstract curved cyan shapes */}
          <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-white/20 blur-xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-teal-500/10 blur-lg pointer-events-none" />

          {/* Top Quote Content */}
          <div className="relative z-10 space-y-2 pt-1">
            <span className="text-4xl lg:text-5xl font-serif text-[#0d9488]/80 leading-none block select-none">“</span>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-wider uppercase leading-tight font-sans">
              PUTTING <br />
              <span className="text-[#0d9488]">PEOPLE FIRST</span> IN <br />
              EVERY HEALTHCARE <br />
              MOMENT
            </h2>
            <p className="text-[11px] font-semibold text-slate-600 tracking-wide uppercase mt-1">
              Your health, our priority. Always here for you.
            </p>
          </div>

          {/* Doctor Hero Image */}
          <div className="relative z-10 flex justify-center items-end mt-2 overflow-hidden max-h-[240px] lg:max-h-[280px]">
            <img
              src="/doctor_hero.png"
              alt="Healthcare Professional"
              className="max-h-[240px] lg:max-h-[280px] w-auto object-contain drop-shadow-xl transform hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;



