import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Shield, Lock, User, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import cyberAudio from '../utils/CyberSoundEngine';

export const Login: React.FC = () => {
  const { isAuthenticated, login, register, deviceId } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    cyberAudio.tactileClick();

    try {
      if (isRegister) {
        await register(username, password);
        setIsRegister(false);
      } else {
        await login(username, password);
        navigate('/');
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        'Authentication failed. Please verify credentials.';
      setError(String(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 font-sans animate-fade-in">
      <div className="w-full max-w-md glass-modal rounded-3xl p-8 flex flex-col gap-6 animate-scale-in">
        {/* Brand Stamp */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.08] border border-white/15 text-[#7CE8DF] flex items-center justify-center mx-auto mb-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.22),0_0_20px_rgba(72,185,173,0.18)] backdrop-blur-md">
            <Shield className="w-6 h-6 stroke-[2.2]" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#ECEBE4] font-display">
            Sentinel // Obsidian Intelligence
          </h1>
          <p className="text-xs text-[#94A3B8] mt-1.5 font-mono">
            Cryptographic Single-Device Session
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-2xl bg-red-500/15 border border-red-400/35 backdrop-blur-md text-xs text-red-200 flex items-center gap-2.5 animate-fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-300" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
          <div>
            <label className="text-[#94A3B8] font-medium block mb-1.5 tracking-wide">
              Analyst Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="glass-input w-full px-3.5 py-2.5 text-xs"
              required
            />
          </div>

          <div>
            <label className="text-[#94A3B8] font-medium block mb-1.5 tracking-wide">
              Security Key / Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-input w-full px-3.5 py-2.5 text-xs"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-glass btn-glass-primary w-full py-3 rounded-2xl font-semibold font-sans text-xs cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading && <span className="w-3.5 h-3.5 glass-spinner" />}
            <span>{loading ? 'Authenticating...' : isRegister ? 'Register Identity' : 'Authenticate Session'}</span>
            {!loading && <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </form>

        <div className="flex items-center justify-between pt-3 border-t border-white/15 text-[11px] text-[#94A3B8] font-mono">
          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="glass-link hover:text-[#7CE8DF] font-medium transition-colors cursor-pointer"
          >
            {isRegister ? '← Back to Login' : 'Register New Device'}
          </button>
          <span className="text-[10px] text-[#94A3B8]/70 truncate max-w-[150px]">
            DevID: {deviceId ? deviceId.slice(0, 12) + '...' : 'calibrated'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
