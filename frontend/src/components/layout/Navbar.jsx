import React from 'react';
import { Bell, Search, Shield, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <header className="h-16 bg-slate-900/80 border-b border-slate-800 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
      {/* Search Input Placeholder */}
      <div className="relative w-72">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search health records, reports..."
          className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-1.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-teal-500"
        />
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-4">
        {/* Prototype Safety Badge */}
        <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-medium text-amber-400">
          <Shield className="w-3.5 h-3.5" />
          Research Prototype v0.1.0
        </span>

        {/* Notifications */}
        <button className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg relative">
          <Bell className="w-5 h-5" />
          <span className="w-2 h-2 bg-teal-400 rounded-full absolute top-2 right-2"></span>
        </button>

        {/* User Profile avatar */}
        <Link to="/patient/profile" className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-teal-600 flex items-center justify-center text-slate-950 font-bold text-sm">
            <User className="w-4 h-4 text-slate-950" />
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-sm font-medium text-slate-200 leading-tight">Patient User</p>
            <p className="text-xs text-slate-400">patient@healthguard.ai</p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
