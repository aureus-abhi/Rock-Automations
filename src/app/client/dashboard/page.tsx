"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCurrency } from "@/context/CurrencyContext";
import {
  Briefcase,
  Sparkles,
  ArrowRight,
  Plus,
  Clock,
  CheckCircle2,
  DollarSign,
  AlertCircle,
  FolderGit2,
  Send,
  Building2,
  ShieldCheck,
  Zap,
  User
} from "lucide-react";

export default function ClientDashboardPage() {
  const { user } = useAuth();
  const { currency, formatPrice } = useCurrency();

  const [projects, setProjects] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"projects" | "enquiries">("projects");

  useEffect(() => {
    Promise.all([
      fetch("/api/v1/projects").then((r) => r.json()),
      fetch("/api/v1/enquiries").then((r) => r.json()).catch(() => ({ success: false, data: [] }))
    ])
      .then(([projRes, enqRes]) => {
        if (projRes.success && projRes.data) {
          setProjects(projRes.data);
        }
        if (enqRes.success && enqRes.data) {
          setEnquiries(enqRes.data.enquiries || enqRes.data || []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B] py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#EAE3FA] pb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#6D4AFF]" />
            <span>Client Workspace &bull; Escrow Monitored</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
            Client Project Dashboard
          </h1>
          <p className="text-sm text-slate-500 font-sans leading-relaxed max-w-2xl">
            Supervise your active project specifications, invite verified talent, and manage milestone deliverables.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/start-project"
            className="px-5 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white shadow-lg shadow-violet-500/20 inline-flex items-center gap-2 transition"
          >
            <Plus className="w-4 h-4" /> Start New Project
          </Link>
          <Link
            href="/talent"
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-white border border-violet-200 text-slate-600 hover:text-[#1E1B4B] transition"
          >
            Browse Verified Talent
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-[#EAE3FA] shadow-lg">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Projects</span>
            <FolderGit2 className="w-5 h-5 text-[#6D4AFF]" />
          </div>
          <div className="text-3xl font-extrabold text-[#1E1B4B]">{projects.length}</div>
          <div className="text-xs text-slate-500 mt-1">Active project listings</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#EAE3FA] shadow-lg">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Direct Enquiries</span>
            <Send className="w-5 h-5 text-[#6D4AFF]" />
          </div>
          <div className="text-3xl font-extrabold text-[#1E1B4B]">{enquiries.length}</div>
          <div className="text-xs text-slate-500 mt-1">Engineer inquiries submitted</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#EAE3FA] shadow-lg">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Escrow Protection</span>
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-600">100% Protected</div>
          <div className="text-xs text-slate-500 mt-1">Milestone-gated releases</div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-[#EAE3FA] shadow-lg">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Active Currency</span>
            <DollarSign className="w-5 h-5 text-[#6D4AFF]" />
          </div>
          <div className="text-3xl font-extrabold text-[#1E1B4B] font-mono">{currency}</div>
          <div className="text-xs text-slate-500 mt-1">Real-time exchange conversion</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-[#EAE3FA]">
        <button
          onClick={() => setActiveTab("projects")}
          className={`pb-3 text-sm font-bold transition cursor-pointer flex items-center gap-2 border-b-2 ${
            activeTab === "projects"
              ? "border-[#7C5DFA] text-[#6D4AFF]"
              : "border-transparent text-slate-500 hover:text-[#1E1B4B]"
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>My Projects ({projects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("enquiries")}
          className={`pb-3 text-sm font-bold transition cursor-pointer flex items-center gap-2 border-b-2 ${
            activeTab === "enquiries"
              ? "border-[#7C5DFA] text-[#6D4AFF]"
              : "border-transparent text-slate-500 hover:text-[#1E1B4B]"
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Direct Enquiries ({enquiries.length})</span>
        </button>
      </div>

      {/* Tab Contents */}
      {loading ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-[#EAE3FA] shadow-sm">
          <div className="w-8 h-8 border-2 border-[#7C5DFA] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-500">Loading projects...</p>
        </div>
      ) : activeTab === "projects" ? (
        <div className="space-y-4">
          {projects.length === 0 ? (
            <div className="bg-white p-12 sm:p-16 rounded-3xl border border-[#EAE3FA] text-center space-y-4 shadow-sm">
              <FolderGit2 className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-[#1E1B4B]">No Projects Published Yet</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Post your first engineering initiative to receive proposals from vetted specialists.
              </p>
              <div className="pt-2">
                <Link
                  href="/start-project"
                  className="px-6 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] text-white inline-flex items-center gap-2 shadow-lg"
                >
                  <Plus className="w-4 h-4" /> Start a Project
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="bg-white p-6 sm:p-7 rounded-2xl border border-[#EAE3FA] hover:border-violet-300 hover:shadow-lg transition group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-medium">
                        {p.category}
                      </span>
                      <h3 className="text-lg font-bold text-[#1E1B4B] group-hover:text-[#5B3DF5] transition mt-1.5">{p.title}</h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-bold text-[#1E1B4B] font-mono">
                        {p.budget_min && p.budget_max
                          ? `${formatPrice(p.budget_min, p.currency || 'INR')} - ${formatPrice(p.budget_max, p.currency || 'INR')}`
                          : formatPrice(p.budget_min || p.budget_max || 5000, p.currency || 'INR')}
                      </div>
                      <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1.5 sm:justify-end">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        {p.status || "OPEN"}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-4">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#EAE3FA] text-xs">
                    <div className="flex items-center gap-4 text-slate-500 text-xs">
                      <span>⏱ Timeline: {p.timeline || "Flexible"}</span>
                      <span>📅 Created: {new Date(p.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/talent?category=${encodeURIComponent(p.category)}`}
                        className="px-3.5 py-1.5 rounded-lg bg-[#F6F3FF] hover:bg-violet-50 border border-violet-200 text-[#6D4AFF] text-xs font-medium transition"
                      >
                        Invite Matching Talent &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.length === 0 ? (
            <div className="bg-white p-12 sm:p-16 rounded-3xl border border-[#EAE3FA] text-center space-y-4 shadow-sm">
              <Send className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-[#1E1B4B]">No Direct Inquiries Yet</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
                Explore the verified directory to contact engineers directly for consultations.
              </p>
              <div className="pt-2">
                <Link
                  href="/talent"
                  className="px-6 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] text-white inline-flex items-center gap-2 shadow-lg"
                >
                  Browse Verified Talent
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white p-6 rounded-2xl border border-[#EAE3FA] shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-500 font-mono">ENQUIRY #{enq.id.slice(0, 8)}</p>
                      <h4 className="text-base font-bold text-[#1E1B4B] mt-0.5">{enq.project_title || enq.subject || "Project Scope Discussion"}</h4>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-xs font-bold text-[#6D4AFF] uppercase">
                      {enq.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 bg-[#FAF7FF] p-4 rounded-xl border border-[#EAE3FA] leading-relaxed">
                    {enq.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
