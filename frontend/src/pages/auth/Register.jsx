import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, User, Mail, Lock, AlertCircle, CheckCircle2, Loader2, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('PATIENT');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsSubmitting(true);
    try {
      await register({
        full_name: fullName.trim(),
        email: email.trim(),
        password,
        role,
      });

      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      const detail = err.response?.data?.detail || 'Registration failed. Please check your information.';
      setError(detail);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen w-screen max-h-screen max-w-full overflow-hidden bg-gradient-to-br from-[#12a39d] via-[#109590] to-[#0c706c] flex items-center justify-center p-3 sm:p-4 lg:p-6 font-sans antialiased text-slate-800 relative">
      {/* Background Abstract Decorative Shapes */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-teal-300/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-[#074744]/30 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 rounded-full border-[30px] border-white/10 pointer-events-none" />

      {/* Main Authentication Card - Viewport Bounded (100vh) */}
      <div className="relative z-10 w-full max-w-5xl max-h-[calc(100vh-1.25rem)] lg:max-h-[620px] bg-white rounded-[28px] lg:rounded-[32px] shadow-[0_20px_60px_-15px_rgba(15,23,42,0.25)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-auto">

        {/* LEFT COLUMN: Existing Registration Form */}
        <div className="lg:col-span-6 p-4 sm:p-6 lg:p-7 flex flex-col justify-between bg-white overflow-y-auto lg:overflow-visible">
          <div>
            {/* Logo / Brand Header */}
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-7 h-7 rounded-xl bg-teal-50 flex items-center justify-center text-[#14b8a6] border border-teal-100 shadow-sm">
                <Activity className="w-4 h-4 stroke-[2.5]" />
              </div>
              <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">AI HealthGuard</span>
            </div>

            {/* Title & Subtitle */}
            <div className="mb-2.5">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight mb-0.5">Create Account</h1>
              <p className="text-xs font-medium text-slate-500">Join us and take the first step towards better health.</p>
            </div>

            {/* Error & Success Notifications */}
            {error && (
              <div className="mb-2.5 p-2 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700 font-medium">
                <AlertCircle className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span className="line-clamp-2">{error}</span>
              </div>
            )}

            {success && (
              <div className="mb-2.5 p-2 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-xs text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="line-clamp-2">{success}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-2">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5 ml-1">Full Name</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Dr. Alice Smith or John Doe"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Account Role */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5 ml-1">Account Role</label>
                <div className="relative">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-8 py-1.5 text-xs text-slate-800 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200 appearance-none cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <option value="PATIENT">Patient Account</option>
                    <option value="DOCTOR">Healthcare Professional (Doctor)</option>
                  </select>
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5 ml-1">Password</label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-9 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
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

              {/* Confirm Password */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-700 mb-0.5 ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-9 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/15 transition-all duration-200"
                    required
                    disabled={isSubmitting}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                    tabIndex="-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-center gap-1.5 pt-0.5 ml-1">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-[#14b8a6] focus:ring-[#14b8a6] border-slate-300 accent-[#14b8a6] cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-[11px] text-slate-600 cursor-pointer select-none">
                  I agree to the <span className="text-[#14b8a6] font-semibold hover:underline">Terms</span> and <span className="text-[#14b8a6] font-semibold hover:underline">Privacy Policy</span>
                </label>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1 bg-[#42bfbb] hover:bg-[#34aba7] active:scale-[0.99] text-white font-bold py-2.5 px-5 rounded-full shadow-md shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-200 text-xs sm:text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Registering Account...</span>
                  </>
                ) : (
                  <span>Register</span>
                )}
              </button>
            </form>

            {/* Social Divider */}
            <div className="relative my-2 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200/80" />
              </div>
              <span className="relative bg-white px-3 text-[11px] font-semibold uppercase text-slate-400 tracking-wider">OR</span>
            </div>

            {/* Continue with Google Button (UI ONLY Element) */}
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 border border-slate-200/90 hover:border-slate-300 rounded-full py-2 px-4 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 cursor-pointer active:scale-[0.99]"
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
          <div className="mt-2.5 pt-2 border-t border-slate-100 text-center text-xs font-medium text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#14b8a6] hover:text-[#0d9488] font-bold hover:underline transition-colors">
              Login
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
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight leading-snug font-sans">
              Putting <br />
              <span className="text-[#0d9488]">people first</span> in <br />
              every healthcare <br />
              moment
            </h2>
            <div className="w-8 h-1 bg-[#0d9488] rounded-full my-2" />
            <p className="text-[11px] font-semibold text-slate-600 tracking-wide uppercase">
              Your health, our priority. Always here for you.
            </p>
          </div>

          {/* Doctor Hero Image */}
          <div className="relative z-10 flex justify-center items-end mt-2 overflow-hidden max-h-[240px] lg:max-h-[270px]">
            <img
              src="/doctor_hero.png"
              alt="Healthcare Professional"
              className="max-h-[240px] lg:max-h-[270px] w-auto object-contain drop-shadow-xl transform hover:scale-[1.02] transition-transform duration-300"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;



