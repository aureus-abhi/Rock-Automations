'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  MapPin, 
  MessageSquare, 
  Globe, 
  TrendingUp, 
  CheckCircle2, 
  MessageCircle,
  Zap,
  Sparkles
} from 'lucide-react';

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const pillars = [
    {
      id: 0,
      step: '01',
      action: 'FIND',
      title: 'Lead Discovery',
      shortDesc: 'Discover targeted businesses, prospects and opportunities.',
      description: 'Discover the right businesses, prospects and opportunities across cities, industries and target markets with verified contact intelligence and structured filtering.',
      icon: MapPin,
      badge: 'Targeted Discovery Pipeline',
      benchmarkLabel: 'Targeting Scope',
      benchmarkValue: 'Cities & Niche Filters',
      cardBg: 'bg-[#F4F0FF] border-[#E3D9FF]',
      activeRing: 'ring-2 ring-[#7C5DFA]/35 border-[#7C5DFA] shadow-lg shadow-violet-500/15',
      iconBg: 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-md shadow-violet-500/25',
      accentText: 'text-[#6D4AFF]',
    },
    {
      id: 1,
      step: '02',
      action: 'ENGAGE',
      title: 'AI Outreach',
      shortDesc: 'Personalized messaging, follow-ups and lead engagement.',
      description: 'Connect with potential customers through personalized, structured and scalable outreach workflows across WhatsApp and multi-channel follow-up cadences.',
      icon: MessageSquare,
      badge: 'Compliant Outreach Workflow',
      benchmarkLabel: 'Engagement Method',
      benchmarkValue: 'Controlled & Personalized',
      cardBg: 'bg-[#FFF1F4] border-[#FFD9E3]',
      activeRing: 'ring-2 ring-[#FB7185]/35 border-[#FB7185] shadow-lg shadow-rose-500/15',
      iconBg: 'bg-gradient-to-br from-[#FB7185] to-[#F43F5E] text-white shadow-md shadow-rose-500/25',
      accentText: 'text-[#E11D48]',
    },
    {
      id: 2,
      step: '03',
      action: 'BUILD',
      title: 'Websites & Digital Systems',
      shortDesc: 'Modern, fast and conversion-focused digital experiences.',
      description: 'Build fast, modern and conversion-focused websites and digital systems designed to turn visitors into enquiries, appointments and paying customers.',
      icon: Globe,
      badge: 'High-Converting Web Systems',
      benchmarkLabel: 'System Standard',
      benchmarkValue: 'Sub-Second Page Speeds',
      cardBg: 'bg-[#FFF9EB] border-[#FDE6B0]',
      activeRing: 'ring-2 ring-[#F59E0B]/35 border-[#F59E0B] shadow-lg shadow-amber-500/15',
      iconBg: 'bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-white shadow-md shadow-amber-500/25',
      accentText: 'text-[#D97706]',
    },
    {
      id: 3,
      step: '04',
      action: 'GROW',
      title: 'Analytics & Retention',
      shortDesc: 'Track performance, automate follow-ups and improve customer growth.',
      description: 'Turn incoming opportunities into measurable business growth with clear performance analytics, customer follow-up cadences and retention workflows.',
      icon: TrendingUp,
      badge: 'Retention Architecture',
      benchmarkLabel: 'Growth Focus',
      benchmarkValue: 'Repeat Customer Cadence',
      cardBg: 'bg-[#ECFDF5] border-[#BDEFD6]',
      activeRing: 'ring-2 ring-[#10B981]/35 border-[#10B981] shadow-lg shadow-emerald-500/15',
      iconBg: 'bg-gradient-to-br from-[#34D399] to-[#10B981] text-white shadow-md shadow-emerald-500/25',
      accentText: 'text-[#059669]',
    },
  ];

  const currentPillar = pillars[activeTab];

  return (
    <section className="relative w-full bg-[#FAF7FF] text-[#1E1B4B] pt-10 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Ambient Pastel Mesh Lighting */}
      <div className="absolute top-6 left-1/4 w-[600px] h-[350px] bg-violet-400/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-[500px] h-[450px] bg-rose-300/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Top Pastel Hero Banner Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FCEBF4] via-[#FFF6EC] to-[#EDE9FE] border border-white shadow-[0_20px_50px_-15px_rgba(124,93,250,0.16)] px-6 py-12 sm:px-12 sm:py-16 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 bg-violet-300/25 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center max-w-4xl mx-auto space-y-5">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur border border-violet-200 text-[#6D4AFF] text-xs font-mono font-bold tracking-wider uppercase shadow-sm">
              <Zap className="w-3.5 h-3.5 text-[#6D4AFF]" />
              <span>AI-POWERED CLIENT ACQUISITION & WEB ENGINES</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-[#1E1B4B]">
              We Find, Message, Build & Grow Your Business{' '}
              <span className="bg-gradient-to-r from-[#7C5DFA] via-[#6366F1] to-[#FB7185] bg-clip-text text-transparent underline decoration-violet-400/40 decoration-4">
                Automatically.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
              Architected by Founder <strong className="text-[#1E1B4B] font-semibold">Abhishek Kumar</strong>, <strong className="text-[#1E1B4B] font-semibold">ROCK AUTOMATIONS</strong> builds AI-powered lead discovery systems, personalized outreach workflows and high-converting digital experiences for businesses ready to grow.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
              
              <Link
                href="/start-project"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-violet-500/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold text-sm flex items-center gap-2.5 shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-5 h-5 fill-white text-white" />
                <span>Chat on WhatsApp</span>
              </a>

              <Link
                href="/services"
                className="px-6 py-3.5 rounded-2xl bg-white/90 hover:bg-white border border-violet-200 hover:border-[#7C5DFA] text-[#4338CA] font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 shadow-sm"
              >
                <span>Explore Services</span>
              </Link>

              <Link
                href="/work"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#FF8A7A] to-[#FB7185] hover:from-[#FF7663] hover:to-[#F43F5E] text-white font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 shadow-md shadow-rose-500/20"
              >
                <span>View Real Results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>

        {/* 4 Core Pillars Interactive Engine */}
        <div className="space-y-4 pt-1">
          
          {/* Subtle Framework Sequence Label */}
          <div className="flex items-center justify-center gap-2 text-[11px] font-mono font-bold text-[#6D4AFF] tracking-widest uppercase">
            <span>FIND</span>
            <span className="text-slate-400">&rarr;</span>
            <span>ENGAGE</span>
            <span className="text-slate-400">&rarr;</span>
            <span>BUILD</span>
            <span className="text-slate-400">&rarr;</span>
            <span>GROW</span>
          </div>

          {/* Pillar Selector Tabs — 4-Color Pastel Bento Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = activeTab === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`p-5 rounded-2xl text-left transition-all cursor-pointer border flex flex-col justify-between ${pillar.cardBg} ${
                    isSelected
                      ? pillar.activeRing
                      : 'hover:shadow-md hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${pillar.iconBg}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-xs font-mono font-bold ${pillar.accentText}`}>
                      {pillar.step}
                    </span>
                  </div>

                  <div>
                    <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block mb-0.5 ${pillar.accentText}`}>
                      {pillar.action}
                    </span>
                    <h3 className="text-base font-extrabold tracking-tight text-[#1E1B4B]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs mt-1 leading-snug text-slate-600">
                      {pillar.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Detailed Dashboard Box */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white via-[#F9F6FF] to-[#FFF5F7] border border-violet-200 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6D4AFF]" />
                <span>{currentPillar.badge}</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-extrabold text-[#1E1B4B]">
                {currentPillar.action} &mdash; <span className="text-[#6D4AFF]">{currentPillar.title}</span>
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {currentPillar.description}
              </p>
              <div className="pt-1">
                <a
                  href={`https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20am%20interested%20in%20your%20${encodeURIComponent(currentPillar.title)}%20system%20for%20my%20business`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#6D4AFF] hover:text-[#5B3DF5] transition-colors"
                >
                  <span>Deploy this system for your business</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0 border-t sm:border-t-0 sm:border-l border-[#EAE3FA] pt-4 sm:pt-0 sm:pl-8">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                {currentPillar.benchmarkLabel}
              </span>
              <span className="text-lg sm:text-xl font-bold text-[#6D4AFF] font-mono tracking-tight mt-1">
                {currentPillar.benchmarkValue}
              </span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
