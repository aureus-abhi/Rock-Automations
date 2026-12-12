"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCurrency } from "@/context/CurrencyContext";
import {
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Settings,
  Users,
  FileCheck,
  DollarSign,
  Activity,
  ExternalLink,
  Save,
  Lock,
  Unlock,
  RefreshCw,
  Clock,
  ShieldCheck,
  Inbox,
  KeyRound,
  LogOut,
  Zap,
  ArrowRight
} from "lucide-react";

export default function BlastTerminalPage() {
  const { user, login } = useAuth();
  const { currency, formatPrice } = useCurrency();

  // Security gate states
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);
  const [blastKeyInput, setBlastKeyInput] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Terminal dashboard states
  const [activeTab, setActiveTab] = useState<"stats" | "verifications" | "settings" | "audit" | "enquiries">("stats");
  const [stats, setStats] = useState<any>(null);
  const [verifications, setVerifications] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({
    membership_fee_inr: 7000,
    membership_fee_usd: 70,
    platform_fee_percent: 20,
    membership_terms_version: "v1.0",
    escrow_hold_days: 7,
  });
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Check authorization on mount
  useEffect(() => {
    checkAuthorization();
  }, [user]);

  const checkAuthorization = async () => {
    // Check saved session key first
    const savedKey = typeof window !== 'undefined' ? sessionStorage.getItem('blast_key') : null;
    if (savedKey) {
      const res = await fetch("/api/v1/blast/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: savedKey }),
      }).catch(() => null);
      if (res && res.ok) {
        setIsAuthorized(true);
        loadAllBlastData();
        return;
      }
    }

    if (user && user.role === "ADMIN") {
      setIsAuthorized(true);
      loadAllBlastData();
      return;
    }

    try {
      const res = await fetch("/api/v1/blast/auth");
      const data = await res.json();
      if (data.authorized) {
        setIsAuthorized(true);
        loadAllBlastData();
      } else {
        setIsAuthorized(false);
      }
    } catch {
      setIsAuthorized(false);
    }
  };

  const handleUnlockWithKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blastKeyInput.trim()) return;

    setAuthLoading(true);
    setAuthError("");

    try {
      const res = await fetch("/api/v1/blast/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: blastKeyInput.trim() }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || "Invalid Blast Access Key.");
      }

      if (typeof window !== 'undefined') {
        sessionStorage.setItem('blast_key', blastKeyInput.trim());
      }

      setIsAuthorized(true);
      setBlastKeyInput("");
      loadAllBlastData();
    } catch (err: any) {
      setAuthError(err.message || "Access denied. Invalid Blast Access Key.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLockTerminal = async () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('blast_key');
    }
    try {
      await fetch("/api/v1/blast/auth", { method: "DELETE" });
    } catch {}
    setIsAuthorized(false);
    setStats(null);
    setVerifications([]);
    setEnquiries([]);
    setAuditLogs([]);
  };

  const loadAllBlastData = async () => {
    setLoading(true);
    setError("");

    try {
      const [statsRes, verifRes, setRes, logsRes, enqRes] = await Promise.all([
        fetch("/api/v1/blast/stats").then((r) => r.json()),
        fetch("/api/v1/blast/verifications").then((r) => r.json()),
        fetch("/api/v1/blast/settings").then((r) => r.json()),
        fetch("/api/v1/blast/audit-logs").then((r) => r.json()),
        fetch("/api/v1/blast/enquiries").then((r) => r.json()),
      ]);

      if (statsRes.success) setStats(statsRes.data);
      if (verifRes.success) setVerifications(verifRes.data?.verifications || []);
      if (setRes.success) setSettings(setRes.data?.settings || {});
      if (logsRes.success) setAuditLogs(logsRes.data?.logs || []);
      if (enqRes.success) setEnquiries(enqRes.data?.enquiries || []);
    } catch (err: any) {
      setError("Failed to load Blast system telemetry. Please re-authenticate.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerificationDecision = async (id: string, status: "VERIFIED" | "REJECTED", notes: string) => {
    setActionLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/v1/blast/verifications", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verificationId: id,
          status,
          reviewNotes: notes || `Blast terminal ${status.toLowerCase()} decision recorded.`,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || "Failed to update verification");
      }

      setMessage(`Verification status updated to ${status}.`);
      loadAllBlastData();
    } catch (err: any) {
      setError(err.message || "Failed to process verification.");
    } finally {
      setActionLoading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch("/api/v1/blast/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error?.message || "Failed to save settings");
      }

      setMessage("Platform settings updated successfully across all clients and APIs.");
    } catch (err: any) {
      setError(err.message || "Failed to save settings.");
    } finally {
      setActionLoading(false);
    }
  };

  // -------------------------------------------------------------
  // RENDER: Locked Gate (Unauthorized)
  // -------------------------------------------------------------
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-[#07090E] text-white flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 shadow-lg shadow-amber-500/10">
              <Lock className="w-8 h-8 text-amber-400" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-red-950/60 border border-red-500/40 text-[10px] font-mono font-black uppercase tracking-widest text-red-400 mb-2">
                RESTRICTED TERMINAL • LEVEL-5
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
                Blast Control Access
              </h1>
              <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                Access key enter karne ke baad hi Blast dashboard open hoga.
              </p>
            </div>
          </div>

          <div className="bg-[#0D111A] border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            {authError && (
              <div className="p-3.5 rounded-xl bg-red-950/50 border border-red-500/40 text-red-300 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleUnlockWithKey} className="space-y-4">
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-2">
                  Blast Access Key
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    autoFocus
                    required
                    value={blastKeyInput}
                    onChange={(e) => setBlastKeyInput(e.target.value)}
                    placeholder="Enter Blast Access Key"
                    className="w-full bg-[#07090E] border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 font-mono transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-98 cursor-pointer disabled:opacity-50 transition"
              >
                {authLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    <span>Unlock Blast Dashboard</span>
                  </>
                )}
              </button>
            </form>
          </div>

          <p className="text-[11px] font-mono text-center text-slate-500">
            Rock Automations Core &bull; Unauthorized access attempts are monitored and recorded.
          </p>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // RENDER: Full Blast Control Console (Authorized)
  // -------------------------------------------------------------
  return (
    <div className="min-h-screen bg-[#07090E] text-white py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800 pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>BLAST CONTROL ENGINE &bull; LEVEL-5 PRIVILEGES</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Blast Terminal Console
          </h1>
          <p className="text-sm text-slate-400 font-sans leading-relaxed max-w-2xl">
            Identity vetting queue, platform financial levers, real-time lead pipeline, and immutable security audit trails.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={loadAllBlastData}
            disabled={loading}
            className="px-4 py-2.5 text-xs font-semibold rounded-xl bg-[#0D111A] border border-slate-800 hover:border-amber-400 text-slate-200 hover:text-white transition flex items-center gap-2 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-amber-400" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleLockTerminal}
            className="px-4 py-2.5 text-xs font-bold rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 hover:bg-red-900/60 hover:text-white transition flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock Terminal</span>
          </button>
        </div>
      </div>

      {/* Alerts */}
      {message && (
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-6 border-b border-slate-800 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab("stats")}
          className={`pb-3 text-sm font-semibold transition cursor-pointer flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === "stats"
              ? "border-amber-400 text-amber-400"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Overview &amp; Metrics</span>
        </button>

        <button
          onClick={() => setActiveTab("verifications")}
          className={`pb-3 text-sm font-semibold transition cursor-pointer flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === "verifications"
              ? "border-amber-400 text-amber-400"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>
            Verification Queue ({verifications.filter((v) => v.status === "PENDING").length})
          </span>
        </button>

        <button
          onClick={() => setActiveTab("settings")}
          className={`pb-3 text-sm font-semibold transition cursor-pointer flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === "settings"
              ? "border-amber-400 text-amber-400"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Platform Fees &amp; Policies</span>
        </button>

        <button
          onClick={() => setActiveTab("audit")}
          className={`pb-3 text-sm font-semibold transition cursor-pointer flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === "audit"
              ? "border-amber-400 text-amber-400"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Audit Logs ({auditLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("enquiries")}
          className={`pb-3 text-sm font-semibold transition cursor-pointer flex items-center gap-2 border-b-2 whitespace-nowrap ${
            activeTab === "enquiries"
              ? "border-amber-400 text-amber-400"
              : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <Inbox className="w-4 h-4" />
          <span>Client Enquiries ({enquiries.length})</span>
        </button>
      </div>

      {/* TAB 1: METRICS & STATS */}
      {activeTab === "stats" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Total Clients</span>
              <div className="text-3xl font-extrabold text-white mt-2">
                {stats?.clients || 0}
              </div>
              <p className="text-xs text-slate-400 mt-1">Registered business clients</p>
            </div>

            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Verified Professionals</span>
              <div className="text-3xl font-extrabold text-emerald-400 mt-2">
                {stats?.verifiedProfessionals || 0}
              </div>
              <p className="text-xs text-slate-400 mt-1">Active talent in marketplace</p>
            </div>

            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Pending Reviews</span>
              <div className="text-3xl font-extrabold text-amber-400 mt-2">
                {verifications.filter((v) => v.status === "PENDING").length}
              </div>
              <p className="text-xs text-slate-400 mt-1">Awaiting identity review</p>
            </div>

            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Platform Take Rate</span>
              <div className="text-3xl font-extrabold text-amber-400 mt-2">
                {settings.platform_fee_percent || 20}%
              </div>
              <p className="text-xs text-slate-400 mt-1">Gross - {settings.platform_fee_percent || 20}% = Net payout</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Active Projects</span>
              <div className="text-3xl font-extrabold text-cyan-400 mt-2">
                {stats?.totalProjects || 0}
              </div>
              <p className="text-xs text-slate-400 mt-1">Client projects currently active or completed</p>
            </div>

            <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase text-slate-400">Client Inquiries</span>
              <div className="text-3xl font-extrabold text-yellow-400 mt-2">
                {enquiries.length}
              </div>
              <p className="text-xs text-slate-400 mt-1">Total incoming lead submissions</p>
            </div>
          </div>

          <div className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" /> Founder Spotlight Architecture
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed max-w-3xl">
              Abhishek Kumar is featured as the Founder &amp; Principal Automation Architect with a verified spotlight across the homepage and services routes. The Blast terminal controls all marketplace activities and platform configurations.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: VERIFICATION QUEUE */}
      {activeTab === "verifications" && (
        <div className="space-y-4">
          {verifications.length === 0 ? (
            <div className="bg-[#0D111A] p-12 rounded-3xl border border-amber-500/20 text-center shadow-sm">
              <FileCheck className="w-10 h-10 text-slate-500 mx-auto mb-2" />
              <p className="text-base font-bold text-white">No Pending Verifications</p>
              <p className="text-xs text-slate-400 mt-1">
                All professional applications have been reviewed and resolved.
              </p>
            </div>
          ) : (
            verifications.map((v) => (
              <div
                key={v.id}
                className="bg-[#0D111A] p-6 rounded-2xl border border-amber-500/20 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {v.professional_name || "Applicant"}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          v.status === "VERIFIED"
                            ? "bg-emerald-950/40 text-emerald-400 border border-emerald-500/30"
                            : v.status === "REJECTED"
                            ? "bg-rose-950/40 text-rose-300 border border-rose-500/40"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        }`}
                      >
                        {v.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Submitted: {new Date(v.created_at).toLocaleString()} &bull; ID: {v.id.slice(0, 8)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {v.status === "PENDING" && (
                      <>
                        <button
                          disabled={actionLoading}
                          onClick={() => handleVerificationDecision(v.id, "VERIFIED", "Approved via Blast Terminal.")}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve &amp; Verify
                        </button>
                        <button
                          disabled={actionLoading}
                          onClick={() => handleVerificationDecision(v.id, "REJECTED", "Did not meet technical criteria.")}
                          className="px-3.5 py-1.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-[#07090E] border border-slate-800">
                    <p className="text-slate-400 font-semibold text-[10px] uppercase font-mono">LinkedIn Profile</p>
                    {v.linkedin_url ? (
                      <a
                        href={v.linkedin_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 hover:underline flex items-center gap-1 mt-1 font-semibold truncate"
                      >
                        <span>View LinkedIn</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-slate-500 mt-1 block">None provided</span>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#07090E] border border-slate-800">
                    <p className="text-slate-400 font-semibold text-[10px] uppercase font-mono">GitHub / Portfolio</p>
                    {v.portfolio_url ? (
                      <a
                        href={v.portfolio_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 hover:underline flex items-center gap-1 mt-1 font-semibold truncate"
                      >
                        <span>Inspect Repositories</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-slate-500 mt-1 block">None provided</span>
                    )}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#07090E] border border-slate-800">
                    <p className="text-slate-400 font-semibold text-[10px] uppercase font-mono">ID Proof Document</p>
                    {v.id_document_url ? (
                      <a
                        href={v.id_document_url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 hover:underline flex items-center gap-1 mt-1 font-semibold truncate"
                      >
                        <span>Inspect Document</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="text-slate-500 mt-1 block">Uploaded Document</span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 3: DYNAMIC SETTINGS & POLICIES */}
      {activeTab === "settings" && (
        <form onSubmit={handleSaveSettings} className="bg-[#0D111A] p-8 rounded-3xl border border-amber-500/20 shadow-sm space-y-6 max-w-3xl">
          <div className="border-b border-slate-800/80 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-amber-400" /> Platform Financial &amp; Policy Controls
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Changes update immediately across checkout endpoints, fee ledger calculators, and terms acceptance prompts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Annual Membership Fee (INR ₹)
              </label>
              <input
                type="number"
                value={settings.membership_fee_inr || 7000}
                onChange={(e) => setSettings({ ...settings, membership_fee_inr: Number(e.target.value) })}
                className="w-full bg-[#07090E] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Annual Membership Fee (USD $)
              </label>
              <input
                type="number"
                value={settings.membership_fee_usd || 70}
                onChange={(e) => setSettings({ ...settings, membership_fee_usd: Number(e.target.value) })}
                className="w-full bg-[#07090E] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Platform Success Fee (% of Gross)
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={settings.platform_fee_percent || 20}
                onChange={(e) => setSettings({ ...settings, platform_fee_percent: Number(e.target.value) })}
                className="w-full bg-[#07090E] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition"
              />
              <p className="text-xs text-slate-400 mt-1">Rule: Gross - {settings.platform_fee_percent || 20}% = Net Professional Payout</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Membership Agreement Version
              </label>
              <input
                type="text"
                value={settings.membership_terms_version || "v1.0"}
                onChange={(e) => setSettings({ ...settings, membership_terms_version: e.target.value })}
                className="w-full bg-[#07090E] border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition"
              />
              <p className="text-xs text-slate-400 mt-1">Stored in audit logs upon onboarding acceptance</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 space-y-1.5">
            <p className="font-semibold text-amber-400 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-400" /> Mandatory Earning Disclosure Enforced
            </p>
            <p className="leading-relaxed">
              Platform onboarding mandates explicit active consent: <em>"Membership fee covers identity verification &amp; portfolio hosting; does not guarantee work or income."</em> This disclosure is permanently locked.
            </p>
          </div>

          <button
            type="submit"
            disabled={actionLoading}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black transition flex items-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shadow-amber-500/20"
          >
            <Save className="w-4 h-4" />
            <span>{actionLoading ? "Saving..." : "Save Platform Configuration"}</span>
          </button>
        </form>
      )}

      {/* TAB 4: AUDIT LOGS */}
      {activeTab === "audit" && (
        <div className="bg-[#0D111A] rounded-3xl border border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-800/80 bg-[#07090E] flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-400" /> Immutable Security &amp; Action Log
            </h3>
            <span className="text-xs text-slate-400 font-medium">Total Events: {auditLogs.length}</span>
          </div>

          <div className="divide-y divide-slate-800/80 max-h-[500px] overflow-y-auto">
            {auditLogs.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No audit records found.
              </div>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="p-4 hover:bg-[#07090E]/70 transition text-xs flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-xs text-amber-400 font-semibold font-mono">
                        {log.action}
                      </span>
                      <span className="text-slate-400 text-xs">
                        Actor: {log.actor_id || "SYSTEM"}
                      </span>
                    </div>
                    <p className="text-slate-300 text-xs truncate">
                      Entity: {log.entity_type} ({log.entity_id})
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-slate-400 text-xs flex items-center gap-1 justify-end">
                      <Clock className="w-3 h-3" />
                      {new Date(log.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 5: CLIENT ENQUIRIES */}
      {activeTab === "enquiries" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white uppercase flex items-center gap-2">
              <Inbox className="w-5 h-5 text-amber-400" />
              All Client Project Enquiries ({enquiries.length})
            </h3>
            <span className="text-xs text-slate-400">Incoming Direct Leads Across Platform</span>
          </div>

          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="p-12 text-center bg-[#0D111A] rounded-2xl border border-slate-800 text-slate-400 text-xs">
                No client enquiries have been submitted yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="p-6 rounded-2xl bg-[#0D111A] border border-amber-500/20 shadow-md space-y-4 text-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-[10px] uppercase font-mono">
                          {enq.status}
                        </span>
                        <h4 className="text-sm font-extrabold text-white">{enq.project_title}</h4>
                      </div>
                      <p className="text-slate-400 text-xs mt-1">
                        Client: <span className="text-white font-semibold">{enq.client_name}</span> ({enq.client_email}) &bull; Target: <span className="text-amber-400 font-semibold">{enq.professional_name || enq.professional_id}</span>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-white block">
                        {formatPrice(enq.budget, enq.currency)}
                      </span>
                      <span className="text-[11px] text-slate-400">Timeline: {enq.timeline}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#07090E] border border-slate-800/90 text-slate-300 leading-relaxed font-mono text-xs">
                    "{enq.message}"
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      Received: {new Date(enq.created_at).toLocaleString()}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/917323953042?text=${encodeURIComponent(`Client Lead (${enq.project_title}): ${enq.client_name} - Email: ${enq.client_email} - Budget: ${enq.currency} ${enq.budget} - Message: ${enq.message}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600 hover:text-white transition font-semibold flex items-center gap-1"
                      >
                        Forward to WhatsApp
                      </a>
                      <a
                        href={`mailto:${enq.client_email}?subject=${encodeURIComponent(`Response to your inquiry: ${enq.project_title}`)}`}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition font-semibold"
                      >
                        Reply via Email
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
