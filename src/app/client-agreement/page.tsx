"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, ShieldCheck, FileText, CheckCircle2 } from "lucide-react";

export default function ClientAgreementPage() {
  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B] py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <div className="border-b border-[#EAE3FA] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-mono mb-3">
          <Briefcase className="w-3.5 h-3.5" /> CLIENT CONTRACT TERMS
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
          Client Services & Escrow Agreement
        </h1>
        <p className="text-xs font-mono text-slate-500 mt-2">
          Milestone Protection • Full IP Assignment • Delivery Verification
        </p>
      </div>

      <div className="bg-white border border-[#EAE3FA] p-8 rounded-2xl shadow-xl space-y-8 text-sm text-slate-600 leading-relaxed font-normal">
        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">1. Milestone Escrow System</h2>
          <p>
            When commissioning engineering projects, client funds are held securely in platform escrow. Professionals work toward concrete deliverables and cannot draw down milestone funds until the client explicitly reviews and approves the work.
          </p>
        </section>

        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">2. Full Intellectual Property Assignment</h2>
          <p>
            Upon release of milestone funds, all source code, software architecture, technical documentation, design assets, and database schemas created for that milestone become the exclusive intellectual property of the client.
          </p>
        </section>

        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">3. Review Period & Inspection</h2>
          <p>
            Clients receive a standard 14-day inspection window upon submission of a milestone deliverable to test code, review documentation, or request reasonable revisions within the agreed scope.
          </p>
        </section>

        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">4. Confidentiality & Non-Disclosure</h2>
          <p>
            All business data, proprietary source code, and trade secrets disclosed by the client to verified marketplace professionals are protected under platform standard non-disclosure covenants.
          </p>
        </section>
      </div>
    </div>
  );
}
