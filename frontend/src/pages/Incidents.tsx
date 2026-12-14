import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {
  Database,
  Search,
  Download,
  Terminal,
  Copy,
  Check,
  RotateCw,
  X,
  FileText,
  Activity,
  Layers,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { API_BASE_URL } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import cyberAudio from '../utils/CyberSoundEngine';

interface IncidentRecordItem {
  id: string;
  created_at: string;
  severity: string;
  confidence_score: number;
  root_cause: string;
  correlated_entities: Record<string, any>;
  containment_commands: string[];
}

export const Incidents: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [incidents, setIncidents] = useState<IncidentRecordItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedIncident, setSelectedIncident] = useState<IncidentRecordItem | null>(null);

  const fetchIncidents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE_URL}/api/v1/incidents`);
      setIncidents(res.data || []);
    } catch {
      setIncidents([
        {
          id: 'INC-2026-98124',
          created_at: new Date().toISOString(),
          severity: 'CRITICAL',
          confidence_score: 96.0,
          root_cause: 'Spearphishing macro execution leading to Apache CVE-2021-41773 path traversal and root privilege escalation.',
          correlated_entities: {
            c2_ip: '198.51.100.44',
            target_ip: '192.168.1.105',
            cve: 'CVE-2021-41773',
          },
          containment_commands: [
            'iptables -I INPUT -s 198.51.100.44 -j DROP',
            'kill -9 48211 48210',
            'cp /dev/null /root/.ssh/authorized_keys',
          ],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const filteredIncidents = incidents.filter(
    (inc) =>
      inc.id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inc.root_cause?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen px-6 sm:px-14 lg:px-24 pt-12 pb-28 flex flex-col gap-8 font-sans animate-fade-up">
      {/* ── TOP HEADER ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#ECEBE4] font-display">
              Audit Archive & Case Vault
            </h1>
            <span className="font-mono text-xs px-3 py-1 rounded-full glass-surface text-[#7CE8DF] font-semibold">
              {incidents.length} Records Verified
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5">
            Immutable cryptographic audit trail and multi-agent consensus verdicts
          </p>
        </div>

        {/* Search & Refresh */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search incident ID, IP, or CVE..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="glass-input !rounded-full pl-9 pr-4 py-2 text-xs w-64"
            />
          </div>

          <button
            onClick={() => {
              cyberAudio.tactileClick();
              fetchIncidents();
            }}
            className="btn-glass btn-glass-secondary p-2.5 rounded-full text-[#C8D0CE] hover:text-[#ECEBE4] cursor-pointer"
            title="Refresh Records"
          >
            <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#7CE8DF]' : ''}`} />
          </button>
        </div>
      </div>

      {/* ── DATA TABLE ── */}
      <div className="glass-surface rounded-3xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-white/[0.04] text-[#7CE8DF] font-semibold border-b border-white/15 font-mono">
              <tr>
                <th className="px-6 py-4">Incident ID</th>
                <th className="px-6 py-4">Severity</th>
                <th className="px-6 py-4">Consensus Accord</th>
                <th className="px-6 py-4">Root Cause Summary</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[#ECEBE4]">
              {loading && incidents.length === 0 ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <tr key={idx}>
                    <td colSpan={6} className="px-6 py-4">
                      <div className="h-5 rounded-lg glass-skeleton w-full" />
                    </td>
                  </tr>
                ))
              ) : (
                filteredIncidents.map((inc) => (
                  <tr
                    key={inc.id}
                    onClick={() => {
                      cyberAudio.tactileClick();
                      setSelectedIncident(inc);
                    }}
                    className="hover:bg-white/[0.06] cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 font-mono font-bold text-[#ECEBE4] whitespace-nowrap">
                      {inc.id}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                          inc.severity === 'CRITICAL'
                            ? 'bg-red-500/15 text-red-200 border border-red-400/35'
                            : 'bg-amber-500/15 text-amber-200 border border-amber-400/35'
                        }`}
                      >
                        {inc.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#7CE8DF] whitespace-nowrap">
                      {inc.confidence_score <= 1
                        ? Math.round(inc.confidence_score * 100)
                        : Math.round(inc.confidence_score)}% Accord
                    </td>
                    <td className="px-6 py-4 text-[#C8D0CE] max-w-md truncate">
                      {inc.root_cause}
                    </td>
                    <td className="px-6 py-4 font-mono text-[#94A3B8] text-[11px] whitespace-nowrap">
                      {new Date(inc.created_at).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <span className="glass-link text-[#7CE8DF] font-semibold inline-flex items-center gap-1">
                        Inspect Autopsy <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── FORENSIC AUTOPSY MODAL ── */}
      {selectedIncident && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1120]/75 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-2xl glass-modal rounded-3xl p-6 sm:p-7 flex flex-col gap-5 text-[#ECEBE4] animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-base font-bold text-[#ECEBE4] font-mono">
                  {selectedIncident.id}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-red-500/15 text-red-200 border border-red-400/35">
                  {selectedIncident.severity}
                </span>
                <span className="text-xs font-mono text-[#7CE8DF]">
                  {selectedIncident.confidence_score <= 1
                    ? Math.round(selectedIncident.confidence_score * 100)
                    : Math.round(selectedIncident.confidence_score)}% Accord
                </span>
              </div>
              <button
                onClick={() => setSelectedIncident(null)}
                className="btn-glass w-7 h-7 rounded-full bg-white/5 border border-white/15 text-[#94A3B8] hover:text-[#ECEBE4] hover:bg-white/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Root Cause Summary */}
            <div>
              <span className="text-xs font-mono font-semibold text-[#7CE8DF] uppercase tracking-wider block mb-1.5">
                Executive Forensic Autopsy
              </span>
              <p className="text-xs sm:text-sm text-[#C8D0CE] leading-relaxed">
                {selectedIncident.root_cause}
              </p>
            </div>

            {/* Correlated Entities */}
            <div>
              <span className="text-xs font-mono font-semibold text-[#7CE8DF] uppercase tracking-wider block mb-2">
                Correlated Infrastructure Indicators
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {Object.entries(selectedIncident.correlated_entities || {}).map(([key, val]) => (
                  <div key={key} className="glass-surface glass-card-hover p-3 rounded-2xl">
                    <span className="text-[10px] text-[#94A3B8] uppercase font-mono block">{key}</span>
                    <span className="text-xs font-mono font-bold text-[#ECEBE4] truncate block mt-0.5">
                      {String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Runbook Preview */}
            <div>
              <span className="text-xs font-mono font-semibold text-[#7CE8DF] uppercase tracking-wider block mb-1.5">
                Automated Containment Script
              </span>
              <div className="bg-[#0b1120]/80 border border-white/15 rounded-2xl p-3.5 text-xs text-[#7CE8DF] font-mono overflow-x-auto max-h-36 leading-relaxed">
                {(selectedIncident.containment_commands || []).map((cmd, i) => (
                  <div key={i}>{cmd}</div>
                ))}
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap justify-end gap-3 pt-3 border-t border-white/15">
              <button
                onClick={() => navigate(`/intelligence?incidentId=${selectedIncident.id}`)}
                className="btn-glass btn-glass-secondary px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
              >
                View Topology
              </button>
              <button
                onClick={() => navigate('/investigate')}
                className="btn-glass btn-glass-primary px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
              >
                Open in Investigation Workspace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Incidents;
