import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Shield,
  Search,
  Volume2,
  VolumeX,
  LogOut,
  Activity,
  Zap,
  User,
  Radio,
  Share2,
  Sliders,
  BarChart3,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import CommandPalette from './CommandPalette';
import cyberAudio from '../utils/CyberSoundEngine';
import { useToast } from '../context/ToastContext';

export default function Sidebar() {
  const { logout, username } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => cyberAudio.getMuted());
  const [utcTime, setUtcTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(now.toTimeString().split(' ')[0] + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { to: '/', label: 'Overview', exact: true, icon: Activity },
    { to: '/investigate', label: 'Investigation', icon: Radio },
    { to: '/intelligence', label: 'Threat Intel', icon: Share2 },
    { to: '/sources', label: 'Data Sources', icon: Sliders },
    { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full floating-glass border-x-0 border-t-0 border-b border-white/15 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Brand Identity: SENTINEL // OBSIDIAN */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => navigate('/')}
            >
              <div className="w-8 h-8 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-[#7CE8DF] transition-all duration-250 group-hover:border-[#7CE8DF]/60 group-hover:shadow-tealGlow">
                <Shield className="w-4 h-4 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold tracking-tight text-[#ECEBE4] block leading-tight font-display whitespace-nowrap">
                    Sentinel-AI
                  </span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-white/[0.08] text-[#7CE8DF] border border-white/15 whitespace-nowrap">
                    Obsidian
                  </span>
                </div>
                <span className="text-[10px] text-[#94A3B8] font-medium block whitespace-nowrap tracking-wide">
                  Autonomous Multi-Agent Defense
                </span>
              </div>
            </div>
          </div>

          {/* Center 5 Primary Navigation Tabs (Desktop) */}
          <nav className="hidden md:flex items-center gap-1.5 h-full">
            {navItems.map(({ to, label, exact, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                className={({ isActive }) =>
                  `btn-glass relative px-3.5 py-2 text-xs font-medium rounded-xl transition-all duration-250 flex items-center gap-2 whitespace-nowrap ${
                    isActive
                      ? 'text-[#7CE8DF] font-semibold bg-white/10 border border-white/20 shadow-[0_4px_16px_rgba(0,0,0,0.2)]'
                      : 'text-[#94A3B8] hover:text-[#ECEBE4] hover:bg-white/[0.06]'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right Precision Telemetry Controls */}
          <div className="flex items-center gap-2 sm:gap-3 text-xs flex-shrink-0">
            {/* UTC Clock Readout */}
            <span className="hidden lg:inline text-xs font-mono text-[#94A3B8] bg-white/[0.06] px-2.5 py-1 rounded-lg border border-white/15 whitespace-nowrap">
              {utcTime}
            </span>

            {/* Quick Command Trigger */}
            <button
              onClick={() => {
                cyberAudio.tactileClick();
                setCmdOpen(true);
              }}
              className="btn-glass btn-glass-secondary flex items-center gap-1.5 sm:gap-2 text-[#C8D0CE] hover:text-[#ECEBE4] px-3 py-1.5 rounded-xl cursor-pointer"
              title="Quick Search (⌘K / Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-[#7CE8DF]" />
              <span className="hidden sm:inline text-xs font-medium">Search</span>
              <kbd className="text-[10px] font-mono bg-white/10 text-[#C8D0CE] border border-white/15 px-1.5 py-0.2 rounded-md">
                ⌘K
              </kbd>
            </button>

            {/* Audio Feedback Toggle */}
            <button
              onClick={() => {
                const muted = cyberAudio.toggleMute();
                setIsMuted(muted);
                showToast(
                  muted ? 'info' : 'success',
                  muted ? 'Audio Muted' : 'Audio Feedback Active',
                  muted ? 'Tactile sound notifications disabled' : 'Harmonic telemetry chimes armed'
                );
              }}
              className="btn-glass p-2 text-[#94A3B8] hover:text-[#ECEBE4] rounded-xl hover:bg-white/10 cursor-pointer"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-[#657370]" /> : <Volume2 className="w-4 h-4 text-[#7CE8DF]" />}
            </button>

            {/* Analyst Profile & Exit */}
            <div className="flex items-center gap-2 pl-2 border-l border-white/15">
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#ECEBE4]">
                <User className="w-3.5 h-3.5 text-[#7CE8DF]" />
                <span className="font-semibold text-xs">{username || 'admin'}</span>
              </div>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="btn-glass p-2 text-[#94A3B8] hover:text-[#FECACA] rounded-xl hover:bg-red-500/15 cursor-pointer"
                title="Log Out Session"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn-glass md:hidden p-2 text-[#94A3B8] hover:text-[#ECEBE4] rounded-xl hover:bg-white/10 cursor-pointer"
              title="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/15 bg-[#0f172a]/90 backdrop-blur-xl px-4 py-3 space-y-1.5 animate-dropdown">
            {navItems.map(({ to, label, exact, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `w-full px-3.5 py-2.5 text-xs font-medium rounded-xl transition-all flex items-center gap-2.5 ${
                    isActive
                      ? 'text-[#7CE8DF] font-semibold bg-white/10 border border-white/20'
                      : 'text-[#94A3B8] hover:text-[#ECEBE4] hover:bg-white/[0.06]'
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
            <div className="pt-2 mt-2 border-t border-white/15 flex items-center justify-between text-xs text-[#94A3B8]">
              <span className="font-mono text-[11px]">{utcTime}</span>
              <span className="font-semibold text-[#ECEBE4]">{username || 'admin'}</span>
            </div>
          </div>
        )}
      </header>

      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}

export { Sidebar };
