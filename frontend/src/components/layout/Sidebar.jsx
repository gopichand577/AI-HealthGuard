import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  ShieldAlert,
  Activity,
  FileText,
  Image as ImageIcon,
  Bot,
  Stethoscope,
  Sparkles,
  TrendingUp,
  LayoutDashboard,
  Users,
  User,
  LogOut
} from 'lucide-react';

export const Sidebar = ({ role = 'patient' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const patientLinks = [
    { to: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/patient/profile', label: 'Health Profile', icon: User },
    { to: '/patient/risk-prediction', label: 'Risk Prediction', icon: Activity },
    { to: '/patient/reports', label: 'Medical Reports', icon: FileText },
    { to: '/patient/image-analysis', label: 'Image Analysis', icon: ImageIcon },
    { to: '/patient/assistant', label: 'AI Assistant', icon: Bot },
    { to: '/patient/triage', label: 'Symptom Triage', icon: Stethoscope },
    { to: '/patient/recommendations', label: 'Recommendations', icon: Sparkles },
    { to: '/patient/health-trends', label: 'Health Trends', icon: TrendingUp },
  ];

  const doctorLinks = [
    { to: '/doctor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/doctor/patients', label: 'Patient Roster', icon: Users },
  ];

  const links = role === 'doctor' ? doctorLinks : patientLinks;

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between min-h-screen">
      <div>
        {/* Brand Logo Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800 gap-3">
          <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400 border border-teal-500/20">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-slate-100 leading-tight">AI HealthGuard</h1>
            <p className="text-xs text-teal-400 font-medium">Healthcare Platform</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            {role === 'doctor' ? 'Clinical Workspace' : 'Patient Workspace'}
          </p>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Info & Sign out */}
      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 p-3 rounded-lg flex items-center justify-between">
          <div className="truncate">
            <p className="text-xs font-medium text-slate-200 truncate">{user?.full_name || 'User Profile'}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role || role} Role</p>
          </div>
          <button onClick={handleLogout} title="Sign Out" className="text-slate-400 hover:text-rose-400 p-1 flex-shrink-0">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
