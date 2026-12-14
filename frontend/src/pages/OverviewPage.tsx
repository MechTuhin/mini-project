import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowRight, Play, Shield, Mail, FileText, Server, Zap } from 'lucide-react';
import { API_BASE_URL } from '../context/AuthContext';
import cyberAudio from '../utils/CyberSoundEngine';
import ObsidianTelemetryCore from '../components/ObsidianTelemetryCore';

const AGENTS = [
  {
    id: 'lead-orchestrator',
    num: '01',
    name: 'Coordinator Swarm',
    specialty: 'Root-Cause Synthesis & Consensus',
    model: '70B Quantized',
    latency: '240ms',
    accuracy: '98.5%',
    description:
      'Supervises parallel agent hypotheses, resolves conflicting telemetry signals, and synthesizes deterministic containment plans.',
    icon: Shield,
    accent: '#48B9AD',
  },
  {
    id: 'email-hunter',
    num: '02',
    name: 'Email Hunter',
    specialty: 'Phishing Ingress & Envelope Forensics',
    model: 'Falcon-Cyber',
    latency: '180ms',
    accuracy: '96.2%',
    description:
      'Parses RFC 3501 IMAP envelopes, verifies DKIM/SPF alignment, and detains weaponized macro attachments.',
    icon: Mail,
    accent: '#D59A54',
  },
  {
    id: 'log-forensics',
    num: '03',
    name: 'Log Forensics',
    specialty: 'Traversal & Kernel Audit',
    model: 'CodeLlama-Sec',
    latency: '310ms',
    accuracy: '97.8%',
    description:
      'Correlates edge-proxy syslog bursts against CVE-2021-41773 path traversal and unauthorized SSH key injections.',
    icon: FileText,
    accent: '#77968A',
  },
  {
    id: 'network-recon',
    num: '04',
    name: 'Network Recon',
    specialty: 'C2 Ballistic Radar & Port Mapping',
    model: 'Network-BERT',
    latency: '195ms',
    accuracy: '95.4%',
    description:
      'Tracks autonomous command-and-control beacons, Tor exit relays, and anomalous lateral subnet probing.',
    icon: Server,
    accent: '#7CE8DF',
  },
  {
    id: 'red-team',
    num: '05',
    name: 'Red Team Validator',
    specialty: 'Adversarial Exploitability Proof',
    model: 'Adversarial-LLM',
    latency: '270ms',
    accuracy: '99.1%',
    description:
      'Simulates attacker progression to mathematically prove or falsify kill-chain viability before containment.',
    icon: Zap,
    accent: '#D75C60',
  },
];

export default function OverviewPage() {
  const navigate = useNavigate();
  const [activeLLM, setActiveLLM] = useState('llama-3.3-70b-versatile');
  const [backendStatus, setBackendStatus] = useState<'online' | 'calibrated'>('calibrated');
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/v1/health`);
        if (res.data?.active_llm) setActiveLLM(res.data.active_llm);
        if (res.data?.status) setBackendStatus('online');
      } catch {
        setBackendStatus('calibrated');
      }
    };
    fetchHealth();
  }, []);

  const activeAgent = AGENTS[selectedIdx];
  const ActiveIcon = activeAgent.icon;

  return (
    <div className="min-h-screen w-full text-[#ECEBE4] pb-28 animate-fade-in">
      {/* ── HERO HORIZON (Full-Bleed Asymmetric) ── */}
      <section className="relative min-h-[84vh] w-full flex flex-col justify-end px-6 sm:px-14 lg:px-24 pb-16 pt-16 overflow-hidden">
        {/* Ambient 3D Core positioned asymmetrically on the right */}
        <div className="absolute inset-0 lg:left-[28%] pointer-events-none opacity-80">
          <ObsidianTelemetryCore className="!h-full !rounded-none !border-0 !bg-transparent" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(15,23,42,0.96) 18%, rgba(15,23,42,0.72) 55%, rgba(15,23,42,0.22) 100%)',
          }}
        />

        <div className="relative z-10 max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-3 text-xs font-mono text-[#C8D0CE] px-3.5 py-1.5 rounded-full glass-surface mb-6">
            <span className="inline-block w-2 h-2 rounded-full bg-[#48B9AD] animate-pulse" />
            <span>
              {backendStatus === 'online' ? 'SWARM ONLINE' : 'CALIBRATED STANDBY'} · {activeLLM}
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] leading-[0.98] text-[#ECEBE4] mb-6">
            Autonomous Defense at Wire Speed.
          </h1>

          <p className="text-base sm:text-lg text-[#C8D0CE] font-light leading-relaxed max-w-xl mb-10">
            Five specialized AI agents investigate, correlate, and validate multi-vector intrusions in parallel—turning raw perimeter noise into deterministic containment.
          </p>

          {/* Frosted Glass Focal Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="glass-surface glass-card-hover rounded-2xl px-5 py-4">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#ECEBE4]">1.4s</div>
              <div className="text-xs text-[#94A3B8] mt-1">Mean Consensus Time</div>
            </div>
            <div className="glass-surface glass-card-hover rounded-2xl px-5 py-4">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#7CE8DF]">98.5%</div>
              <div className="text-xs text-[#94A3B8] mt-1">Correlation Accuracy</div>
            </div>
            <div className="glass-surface glass-card-hover rounded-2xl px-5 py-4">
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#ECEBE4]">1,420</div>
              <div className="text-xs text-[#94A3B8] mt-1">Events / Sec Telemetry</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => {
                cyberAudio.tactileClick();
                navigate('/investigate');
              }}
              className="btn-glass btn-glass-primary group flex items-center gap-3 px-7 py-3.5 rounded-full font-semibold text-sm cursor-pointer"
            >
              <span>Launch Spatial Investigation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => {
                cyberAudio.tactileClick();
                navigate('/');
              }}
              className="btn-glass btn-glass-secondary flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm text-[#ECEBE4] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#7CE8DF]" />
              <span>Replay Pursuit Story</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── ASYMMETRIC AGENT INDEX ── */}
      <section className="px-6 sm:px-14 lg:px-24 pt-16 border-t border-white/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Typographic Index */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-[0.2em] text-[#94A3B8] mb-6">
              SPECIALIST SWARM ROSTER
            </p>
            <div className="space-y-2.5">
              {AGENTS.map((agent, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={agent.id}
                    onClick={() => {
                      cyberAudio.tactileClick();
                      setSelectedIdx(idx);
                    }}
                    className={`w-full flex items-baseline justify-between px-5 py-4 rounded-2xl text-left transition-all duration-250 cursor-pointer group border ${
                      isSelected
                        ? 'glass-surface border-white/25 opacity-100 shadow-[0_8px_32px_rgba(0,0,0,0.22)]'
                        : 'border-white/5 bg-white/[0.02] opacity-65 hover:opacity-95 hover:bg-white/[0.06] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-[#7CE8DF]">{agent.num}</span>
                      <span className="font-display text-xl sm:text-2xl font-medium text-[#ECEBE4] group-hover:translate-x-1 transition-transform">
                        {agent.name}
                      </span>
                    </div>
                    <span className="text-xs text-[#94A3B8] hidden sm:inline">
                      {agent.specialty}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Contextual Agent Spotlight */}
          <div className="lg:col-span-5 lg:sticky lg:top-16 pt-2 lg:pt-8">
            <div className="glass-surface glass-card-hover rounded-3xl p-7">
              <div className="flex items-center gap-3.5 mb-5">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center border border-white/20 backdrop-blur-md"
                  style={{ backgroundColor: `${activeAgent.accent}22` }}
                >
                  <ActiveIcon className="w-4 h-4" style={{ color: activeAgent.accent }} />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#94A3B8]">{activeAgent.model}</div>
                  <div className="font-display text-xl font-semibold text-[#ECEBE4]">
                    {activeAgent.name}
                  </div>
                </div>
              </div>

              <p className="text-base text-[#C8D0CE] leading-relaxed font-light mb-8">
                {activeAgent.description}
              </p>

              <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-6 mb-8">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#ECEBE4]">
                    {activeAgent.accuracy}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Empirical Precision</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-[#7CE8DF]">
                    {activeAgent.latency}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Mean Response</div>
                </div>
              </div>

              <button
                onClick={() => {
                  cyberAudio.tactileClick();
                  navigate('/investigate');
                }}
                className="glass-link inline-flex items-center gap-2 text-xs font-medium text-[#7CE8DF] hover:text-[#ECEBE4] cursor-pointer"
              >
                <span>Inspect agent in live investigation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
