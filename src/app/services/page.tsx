"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCurrency } from "@/context/CurrencyContext";
import { 
  Search, 
  MessageSquare, 
  Globe, 
  TrendingUp, 
  Zap,
  CheckCircle2, 
  MessageCircle, 
  Sparkles,
  ArrowRight,
  Plus,
  Minus
} from "lucide-react";

const services = [
  {
    id: "lead-discovery",
    number: "01",
    action: "FIND",
    icon: Search,
    title: "FIND — Lead Discovery & Market Intelligence",
    slug: "/services/lead-discovery",
    description:
      "Discover the right businesses, prospects and opportunities across cities, industries and target markets with structured data and verified contact intelligence.",
    features: [
      "Business Discovery",
      "Lead Filtering",
      "Location Targeting",
      "Contact Research",
      "Market Segmentation",
    ],
    startingPriceInr: 4999,
    period: "/month",
    priceNote: "Configured to your target cities and sectors",
    tag: "DISCOVERY",
    tagColor: "bg-[#7C5DFA] text-white",
  },
  {
    id: "ai-outreach",
    number: "02",
    action: "ENGAGE",
    icon: MessageSquare,
    title: "ENGAGE — AI Outreach & Follow-Up",
    slug: "/services/ai-outreach",
    description:
      "Connect with potential customers through personalized, structured and scalable outreach workflows across WhatsApp and professional communication channels.",
    features: [
      "AI-Powered Messaging",
      "Personalization",
      "Follow-Up Automation",
      "Lead Qualification",
      "Outreach Campaigns",
    ],
    startingPriceInr: 6999,
    period: "/month",
    priceNote: "Controlled, compliant & personalized cadences",
    tag: "OUTREACH",
    tagColor: "bg-emerald-500 text-white",
  },
  {
    id: "web-development",
    number: "03",
    action: "BUILD",
    icon: Globe,
    title: "BUILD — Websites & Digital Experiences",
    slug: "/services/web-development",
    description:
      "Build fast, modern and conversion-focused websites designed to turn visitors into enquiries, scheduled appointments and paying customers.",
    features: [
      "Business Websites",
      "Landing Pages",
      "Mobile Optimization",
      "WhatsApp Integration",
      "SEO Foundations",
    ],
    startingPriceInr: 14999,
    period: " one-time",
    priceNote: "High-performance Next.js architecture",
    tag: "DIGITAL",
    tagColor: "bg-sky-500 text-white",
  },
  {
    id: "business-automation",
    number: "04",
    action: "AUTOMATE",
    icon: Zap,
    title: "AUTOMATE — Business Process Automation",
    slug: "/services/business-automation",
    description:
      "Automate repetitive business workflows so teams can spend more time serving customers and closing opportunities with dependable system backends.",
    features: [
      "Workflow Automation",
      "Lead Management",
      "Notifications",
      "Data Synchronization",
      "Custom Business Automations",
    ],
    startingPriceInr: 7999,
    period: "/month",
    priceNote: "Custom integrations and webhook triggers",
    tag: "WORKFLOW",
    tagColor: "bg-amber-500 text-white",
  },
  {
    id: "analytics-retention",
    number: "05",
    action: "GROW",
    icon: TrendingUp,
    title: "GROW — Analytics & Retention",
    slug: "/services/analytics-retention",
    description:
      "Turn incoming opportunities into measurable growth with analytics, customer follow-up and retention workflows that build long-term repeat business.",
    features: [
      "Lead Tracking",
      "Analytics",
      "Customer Follow-Up",
      "Retention Automation",
      "Performance Insights",
    ],
    startingPriceInr: 3999,
    period: "/month",
    priceNote: "Ongoing performance reviews and reviews flow",
    tag: "RETENTION",
    tagColor: "bg-rose-500 text-white",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consultation & Scope",
    desc: "We analyze your business model, target market and operational bottlenecks to determine the best automation setup.",
  },
  {
    step: "02",
    title: "Architecture & Setup",
    desc: "Within 3-5 days, we build and test your custom lead pipeline, messaging workflows and web landing funnels.",
  },
  {
    step: "03",
    title: "Launch & Qualification",
    desc: "We deploy the systems, verify message delivery rates, and establish direct response notifications on your device.",
  },
  {
    step: "04",
    title: "Optimize & Retain",
    desc: "Continuous refinement based on responses, automating review generation and ongoing customer retention.",
  },
];

const faqs = [
  {
    q: "How quickly can an automation system be deployed?",
    a: "Most lead discovery pipelines and WhatsApp outreach sequences can be deployed within 3 to 7 business days following scope finalization.",
  },
  {
    q: "Is WhatsApp outreach compliant with platform rules?",
    a: "Yes. We strictly utilize official WhatsApp Business APIs and adhere to cadence controls and opt-out policies to ensure compliant communication.",
  },
  {
    q: "Can I combine multiple services into one package?",
    a: "Absolutely. Many businesses pair Lead Discovery (FIND) with AI Outreach (ENGAGE) and a High-Converting Website (BUILD). We configure customized growth packages.",
  },
  {
    q: "Do you provide training on how to use the dashboard?",
    a: "Yes, we provide full walkthrough onboarding and continuous technical support via WhatsApp so your team is completely confident.",
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { formatPrice } = useCurrency();

  return (
    <div className="w-full bg-[#FAF7FF] text-[#1E1B4B] min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-mono font-bold tracking-wider uppercase shadow-md shadow-violet-500/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ROCK AUTOMATIONS PORTFOLIO</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-[#1E1B4B]">
            Our Services
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Automation systems designed to help businesses find opportunities, engage prospects, build a stronger digital presence and grow.
          </p>

          <div className="pt-2 flex items-center justify-center gap-4">
            <a
              href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20learn%20more%20about%20your%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-green-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Discuss Requirements on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 5 Services Cards Grid */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.id}
                  className="bg-white rounded-2xl border border-[#EAE3FA] hover:border-violet-300 p-7 flex flex-col justify-between transition-all group shadow-xl hover:shadow-violet-500/10"
                >
                  <div className="space-y-4">
                    
                    {/* Top Row: Icon + Step Badge */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#F2EEFF] border border-[#EAE3FA] text-[#6D4AFF] flex items-center justify-center group-hover:bg-[#7C5DFA] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md font-mono ${svc.tagColor}`}>
                        {svc.tag}
                      </span>
                    </div>

                    {/* Title and Short Description */}
                    <div>
                      <span className="text-[11px] font-mono font-bold text-[#6D4AFF] uppercase tracking-widest block mb-1">
                        SERVICE {svc.number} &bull; {svc.action}
                      </span>
                      <h2 className="text-xl font-extrabold text-[#1E1B4B] group-hover:text-[#5B3DF5] transition-colors leading-snug">
                        {svc.title}
                      </h2>
                      <p className="text-xs text-slate-600 font-normal mt-2 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2 pt-2 border-t border-[#EAE3FA]">
                      <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                        Included Features
                      </span>
                      <ul className="space-y-1.5">
                        {svc.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#6D4AFF] shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  {/* Pricing and Action Links */}
                  <div className="pt-6 mt-6 border-t border-[#EAE3FA] space-y-3">
                    <div>
                      <div className="text-base font-bold text-[#6D4AFF] font-mono">
                        Starting {formatPrice(svc.startingPriceInr, 'INR')}{svc.period}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {svc.priceNote}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href={svc.slug}
                        className="py-2 px-3 rounded-lg bg-[#F4F0FF] hover:bg-[#F2EEFF] border border-violet-200 hover:border-[#7C5DFA] text-[#6D4AFF] text-xs font-bold text-center transition-all flex items-center justify-center gap-1"
                      >
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>

                      <a
                        href={`https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20am%20interested%20in%20your%20${encodeURIComponent(svc.title)}%20service`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition-all flex items-center justify-center gap-1"
                      >
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Process Section */}
        <div className="space-y-8 pt-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-mono font-bold text-[#6D4AFF] uppercase tracking-widest block">
              DELIVERY PROCESS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
              How We Deploy Your Systems
            </h2>
            <p className="text-xs text-slate-500">
              Clear timelines, collaborative setup, and transparent milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-[#EAE3FA] p-5 space-y-2 relative group hover:border-violet-300 transition-all"
              >
                <span className="text-2xl font-mono font-black text-[#6D4AFF]/30 group-hover:text-[#5B3DF5]/60 transition-colors">
                  {p.step}
                </span>
                <h3 className="text-sm font-bold text-[#1E1B4B]">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-6 max-w-3xl mx-auto pt-6">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold text-[#6D4AFF] uppercase tracking-widest block">
              QUESTIONS & ANSWERS
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B]">
              Service Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-[#EAE3FA] overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-[#1E1B4B] hover:text-[#5B3DF5] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <Minus className="w-4 h-4 text-[#6D4AFF] shrink-0" /> : <Plus className="w-4 h-4 text-slate-500 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-[#EAE3FA] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="bg-gradient-to-r from-[#F5F1FF] via-white to-[#FFF4F6] border-2 border-violet-200 rounded-3xl p-8 sm:p-12 text-center space-y-5 shadow-2xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1E1B4B]">
            Ready to deploy an automation engine for your business?
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Schedule a brief conversation with Founder Abhishek Kumar to audit your customer journey and build a deterministic automation pipeline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20discuss%20an%20automation%20project"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-green-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <Link
              href="/pricing"
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-violet-50 border border-violet-300 text-[#6D4AFF] font-bold text-sm transition-all"
            >
              <span>Explore Pricing Plans</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
