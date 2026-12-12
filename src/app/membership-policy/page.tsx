"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export default function MembershipPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B] py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-10">
      <div className="border-b border-[#EAE3FA] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-mono mb-3">
          <ShieldCheck className="w-3.5 h-3.5" /> PROFESSIONAL STANDARDS
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
          Verified Membership Policy
        </h1>
        <p className="text-xs font-mono text-slate-500 mt-2">
          Vetting Criteria • Terms of Acceptance • Non-Guarantee Disclosure
        </p>
      </div>

      <div className="bg-white border border-[#EAE3FA] p-8 rounded-2xl shadow-xl space-y-8 text-sm text-slate-600 leading-relaxed font-normal">
        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">1. Eligibility Criteria</h2>
          <p>
            Membership is open exclusively to software engineers, AI architects, automation developers, and digital practitioners with verifiable track records. Applicants must supply legitimate LinkedIn credentials, repository links, and government ID documentation.
          </p>
        </section>

        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">2. Annual Fee & Maintenance</h2>
          <p>
            The annual membership fee of ₹7,000 / $70 provides 12 months of active verified listing, portfolio hosting, lead inquiry routing, and access to platform escrow services. Renewal requires ongoing compliance with code quality standards and low dispute rates.
          </p>
        </section>

        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-2">
          <p className="font-semibold text-amber-900 flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-[#6D4AFF]" /> 3. Strict Non-Guarantee of Work
          </p>
          <p>
            Under no circumstances does verified membership constitute a promise of client commissions, contract awards, or financial remuneration. Client engagements are initiated solely at client discretion based on individual technical merit.
          </p>
        </div>

        <section className="space-y-3 overflow-x-clip">
          <h2 className="text-lg font-bold text-[#1E1B4B]">4. Code of Conduct & Revocation</h2>
          <p>
            Verified status may be revoked without refund if a member submits malicious code, breaches client confidentiality, engages in platform disintermediation, or engages in fraudulent identity misrepresentation.
          </p>
        </section>
      </div>
    </div>
  );
}
