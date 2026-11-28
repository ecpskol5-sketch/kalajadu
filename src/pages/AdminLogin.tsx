import React, { useState } from 'react';
import { api } from '../services/api';
import { TridentLogo } from '../components/Icons';
import { Lock, User, AlertCircle, ArrowLeft, Shield } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onNavigateHome: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onNavigateHome }) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!adminId.trim() || !password) {
      setErrorMsg('Admin ID and Password are required');
      return;
    }

    setIsLoading(true);

    try {
      await api.login(adminId.trim(), password, rememberMe);
      setIsLoading(false);
      onLoginSuccess();
    } catch (err: any) {
      setIsLoading(false);
      // Per FRD section 4: "Display: Invalid Admin ID or Password. Do not reveal which individual field is incorrect."
      setErrorMsg('Invalid Admin ID or Password');
    }
  };

  return (
    <div className="min-h-screen bg-[#050306] flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans select-none">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-950/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-80 h-80 bg-red-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Return Home Button */}
      <div className="absolute top-6 left-6 z-20">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red-950/80 bg-black/60 text-xs text-zinc-400 hover:text-white hover:border-red-700 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Website</span>
        </button>
      </div>

      {/* Dark Glass Login Card */}
      <div className="w-full max-w-md bg-[#0c0810]/90 backdrop-blur-xl border border-red-900/60 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.25)] p-8 relative z-10 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative mb-3 group">
            <TridentLogo className="w-12 h-14 text-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.6)]" />
            <div className="absolute -inset-2 bg-red-600/20 rounded-full blur-md -z-10" />
          </div>
          <h1 className="font-cinzel font-black text-2xl tracking-[0.2em] text-red-600 uppercase drop-shadow-[0_2px_10px_rgba(220,38,38,0.5)]">
            KALAA JADU
          </h1>
          <span className="text-[11px] font-cinzel text-zinc-400 tracking-[0.25em] uppercase font-semibold mt-1">
            Admin Sanctum Authentication
          </span>
        </div>

        {/* Error Alert Box */}
        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-950/70 border border-red-700/80 text-red-200 text-xs flex items-center gap-2.5 animate-in shake">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Admin ID Field */}
          <div>
            <label className="block text-xs font-cinzel font-semibold text-zinc-300 mb-1.5 uppercase tracking-wider">
              Admin ID
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="Enter Admin ID"
                autoComplete="username"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#140b17] border border-red-950 text-zinc-100 text-sm focus:outline-none focus:border-red-600 focus:shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all font-sans"
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-cinzel font-semibold text-zinc-300 mb-1.5 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#140b17] border border-red-950 text-zinc-100 text-sm focus:outline-none focus:border-red-600 focus:shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all font-mono"
              />
            </div>
          </div>

          {/* Options Row */}
          <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-zinc-700 bg-zinc-900 text-red-600 focus:ring-red-600"
              />
              <span>Remember me</span>
            </label>
            <span className="text-[11px] text-zinc-500">Encrypted Auth</span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full glow-red-button py-3.5 rounded-xl text-white font-cinzel font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.5)] hover:shadow-[0_0_35px_rgba(239,68,68,0.8)] transition-all"
          >
            {isLoading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <Shield className="w-4 h-4" />
                <span>LOGIN</span>
              </>
            )}
          </button>
        </form>

        {/* Credentials Reminder */}
        <div className="mt-6 pt-4 border-t border-red-950/60 text-center">
          <p className="text-[11px] text-zinc-500 font-sans">
            Default Sanctum Credentials: <span className="text-zinc-300 font-mono font-semibold">Bisu</span> / <span className="text-zinc-300 font-mono font-semibold">Bisu</span>
          </p>
        </div>

      </div>
    </div>
  );
};
