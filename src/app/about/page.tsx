"use client";

import React from "react";
import Image from "next/image";
import { 
  Search, 
  MessageSquare, 
  Globe, 
  TrendingUp, 
  Users, 
  Zap, 
  Compass, 
  ShieldCheck, 
  Rocket, 
  Sparkles,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Phone
} from "lucide-react";

const pillars = [
  {
    id: "FIND",
    icon: Search,
    title: "FIND",
    subtitle: "Lead Discovery",
    description:
      "We build automated bots that scrape WhatsApp groups, Google Maps, Instagram pages & local directories to find your next 1,000 customers — before your competition does.",
    color: "from-violet-100/70 to-indigo-50/50",
    border: "border-violet-200",
    tag: "Lead Discovery Bots",
    iconColor: "text-[#6D4AFF]",
  },
  {
    id: "MESSAGE",
    icon: MessageSquare,
    title: "MESSAGE",
    subtitle: "AI Outreach",
    description:
      "Automated WhatsApp & SMS campaigns with personalized messages, smart follow-up sequences, and AI-driven replies that convert leads into paying customers 24/7.",
    color: "from-rose-100/70 to-amber-50/50",
    border: "border-violet-200",
    tag: "AI-Powered Outreach",
    iconColor: "text-[#6D4AFF]",
  },
  {
    id: "BUILD",
    icon: Globe,
    title: "BUILD",
    subtitle: "Websites & Apps",
    description:
      "High-converting business websites, booking systems, and payment integrations built specifically for salons, restaurants, gyms, clinics and local Indian businesses.",
    color: "from-violet-100/70 to-indigo-50/50",
    border: "border-violet-200",
    tag: "Web & Landing Pages",
    iconColor: "text-[#6D4AFF]",
  },
  {
    id: "GROW",
    icon: TrendingUp,
    title: "GROW",
    subtitle: "Analytics & Retention",
    description:
      "Customer retention flows, loyalty programs, review generation systems, and growth dashboards that turn one-time visitors into loyal, repeat customers.",
    color: "from-rose-100/70 to-amber-50/50",
    border: "border-violet-200",
    tag: "Analytics + Retention",
    iconColor: "text-[#6D4AFF]",
  },
];

const stats = [
  { value: "50+", label: "Automations Built" },
  { value: "100+", label: "Businesses Helped" },
  { value: "3+", label: "Years Experience" },
  { value: "24/7", label: "Support Available" },
];

const values = [
  {
    icon: Users,
    title: "Relationship First",
    desc: "We treat every business like our own. Your growth is our growth.",
  },
  {
    icon: Zap,
    title: "Speed & Results",
    desc: "We move fast, iterate quickly, and focus obsessively on measurable outcomes.",
  },
  {
    icon: Compass,
    title: "Made for India",
    desc: "Built by an Indian, for Indian businesses — we understand the local market deeply.",
  },
  {
    icon: ShieldCheck,
    title: "Honest & Transparent",
    desc: "No hidden fees, no false promises. We show exactly what we do and why it works.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B]">
      {/* Hero */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-300/15 via-transparent to-rose-300/15 pointer-events-none" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#F2EEFF] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-300/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
            <span>ROCK AUTOMATIONS MISSION</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-tight">
            Who We Are &mdash;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5DFA] to-[#6366F1]">
              The Automation Company
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
            We are a team of automation builders on a mission to make every
            salon, restaurant, gym, and clinic in India grow using the power of
            smart automation &mdash; at prices that make sense for real businesses.
          </p>

          <a
            href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20know%20more%20about%20Rock%20Automations"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-extrabold rounded-xl transition-all text-sm uppercase tracking-wider shadow-lg shadow-violet-500/20"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Chat with Abhishek on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="relative">
              <div className="relative w-full max-w-sm mx-auto lg:mx-0">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-400/25 to-rose-300/20 rounded-2xl blur-xl" />
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-violet-300 shadow-2xl shadow-violet-500/20 bg-[#F5F2FF]">
                  <img
                    src="/images/abhishek-kumar.png"
                    alt="Abhishek Kumar - Founder, Rock Automations"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400";
                    }}
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-[#7C5DFA] text-white px-4 py-2 rounded-xl font-black text-sm shadow-xl flex items-center gap-1.5">
                  <Rocket className="w-4 h-4 text-white" />
                  <span>Founder &amp; Builder</span>
                </div>
              </div>
            </div>

            {/* Story */}
            <div className="space-y-6">
              <div>
                <p className="text-[#6D4AFF] text-xs font-bold uppercase tracking-widest mb-1.5">
                  The Founder's Story
                </p>
                <h2 className="text-3xl sm:text-4xl font-black text-[#1E1B4B]">
                  Abhishek Kumar
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Champaran, Bihar &rarr; New Delhi, India
                </p>
              </div>

              <div className="space-y-4 text-slate-700 text-sm leading-relaxed">
                <p>
                  Started Rock Automations with a simple observation: Small and medium business owners in India work 14+ hours a day, yet struggle to get consistent new customers because marketing is manual, messy, and expensive.
                </p>
                <p>
                  We build custom software, web pipelines, and automated WhatsApp bots that solve client acquisition once and for all. What used to take a marketing agency ₹50,000/month, we automate for a fraction of the cost.
                </p>
                <p>
                  Every system is personally tested and architected by Abhishek to ensure zero downtime and measurable return on investment.
                </p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20connect"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold rounded-xl transition-all text-xs"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-[#F5F1FF] via-white to-[#FFF4F6] border border-violet-200 text-center overflow-hidden shadow-xl">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
            <p className="text-[#6D4AFF] text-xs font-mono font-bold uppercase tracking-widest mb-4">
              OUR CORE MISSION
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#1E1B4B] leading-tight">
              &ldquo;Building intelligent growth systems for ambitious businesses.&rdquo;
            </h2>
            <p className="mt-5 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              ROCK AUTOMATIONS connects lead discovery, AI outreach, modern websites and business automation into one seamless growth engine &mdash; designed to reduce repetitive work and create more opportunities to grow.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <p className="text-[#6D4AFF] text-xs font-bold uppercase tracking-widest">
              How We Do It
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-[#1E1B4B]">
              The 4 Pillars of Growth
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              Every service we offer maps to one of four fundamental levers of business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.id}
                  className={`relative p-7 rounded-2xl bg-gradient-to-br ${p.color} border ${p.border} group hover:border-[#7C5DFA]/70 transition-all shadow-lg`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F2EEFF] border border-violet-200 flex items-center justify-center text-[#6D4AFF] group-hover:bg-[#7C5DFA] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#6D4AFF] bg-[#F2EEFF] border border-[#EAE3FA] px-2.5 py-1 rounded-full">
                      {p.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#6D4AFF] mb-1">
                    {p.title}
                  </h3>
                  <p className="text-slate-600 text-xs font-bold uppercase tracking-wider mb-3">
                    {p.subtitle}
                  </p>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#EAE3FA] overflow-x-clip">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label} className="space-y-2">
                <div className="text-4xl sm:text-5xl font-black text-[#6D4AFF] font-mono">
                  {s.value}
                </div>
                <div className="text-slate-600 text-xs uppercase tracking-widest font-semibold">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Culture */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <p className="text-[#6D4AFF] text-xs font-bold uppercase tracking-widest">
              Our Values
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1E1B4B]">
              How We Think &amp; Work
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-[#EAE3FA] hover:border-violet-300 transition-all shadow-md"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#F2EEFF] border border-violet-200 flex items-center justify-center text-[#6D4AFF] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-[#1E1B4B] mb-1">
                      {v.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#EAE3FA] overflow-x-clip">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black text-[#1E1B4B]">
            Ready to{" "}
            <span className="text-[#6D4AFF]">Automate &amp; Grow</span>?
          </h2>
          <p className="text-slate-700 text-base leading-relaxed">
            Join 100+ Indian businesses already using Rock Automations. Let's
            talk about how we can grow your business &mdash; starting today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-extrabold rounded-xl transition-all text-sm uppercase tracking-wider shadow-lg shadow-violet-500/20"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Start on WhatsApp &mdash; Free Consultation</span>
            </a>
          </div>
          <p className="text-slate-500 text-xs font-mono">
            Direct WhatsApp Support &bull; Response within 2 hours
          </p>
        </div>
      </section>
    </div>
  );
}
