import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import FloatingNav from './components/FloatingNav';
import CinematicEntry from './pages/CinematicEntry';
import OverviewPage from './pages/OverviewPage';
import WarRoom from './pages/WarRoom';
import Topology from './pages/Topology';
import Integrations from './pages/Integrations';
import BenchmarksPage from './pages/BenchmarksPage';
import Incidents from './pages/Incidents';
import Login from './pages/Login';

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <div className="relative min-h-screen w-full bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#0b1120] text-[#ECEBE4] font-sans antialiased selection:bg-[#48B9AD]/25 selection:text-[#7CE8DF]">
            {/* Subtle Ambient Aurora Gradients */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              <div className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-sky-500/[0.06] blur-[120px]" />
              <div className="absolute top-1/3 -right-28 w-[32rem] h-[32rem] rounded-full bg-purple-500/[0.05] blur-[130px]" />
              <div className="absolute -bottom-32 left-1/3 w-[30rem] h-[30rem] rounded-full bg-teal-400/[0.05] blur-[120px]" />
            </div>

            <main className="relative z-10 w-full min-h-screen">
              <Routes>
                {/* Cinematic Scroll-Storytelling Entry */}
                <Route path="/" element={<CinematicEntry />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />

                {/* 1. Security Overview (Asymmetric Editorial Horizon) */}
                <Route path="/overview" element={<OverviewPage />} />

                {/* 2. Spatial Investigation Canvas (Multi-Agent Swarm) */}
                <Route path="/investigate" element={<WarRoom />} />
                <Route path="/war-room" element={<WarRoom />} />

                {/* 3. Threat Intelligence (Full-Bleed Graph & Globe) */}
                <Route path="/intelligence" element={<Topology />} />
                <Route path="/topology" element={<Topology />} />

                {/* 4. Data Sources (Editorial Conduit & Chronology) */}
                <Route path="/sources" element={<Integrations />} />
                <Route path="/integrations" element={<Integrations />} />

                {/* 5. Analytics (Empirical Benchmarks & Latency Waterfall) */}
                <Route path="/analytics" element={<BenchmarksPage />} />
                <Route path="/benchmarks" element={<BenchmarksPage />} />

                {/* Direct Case Archive */}
                <Route path="/incidents" element={<Incidents />} />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Discreet Floating Control Dock */}
            <FloatingNav />
          </div>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
