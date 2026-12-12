'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ShieldCheck, 
  ArrowRight, 
  ExternalLink, 
  ChevronRight,
  MessageCircle,
  MapPin,
  MessageSquare,
  Globe,
  TrendingUp,
  Cpu,
  Sparkles
} from 'lucide-react';

export default function FounderShowcase() {
  const skills = [
    'Autonomous AI Pipelines',
    'Lead Scraping & Enrichment',
    'Personalized Outreach (WhatsApp/Email)',
    'High-Converting Web Development',
    'Next.js & Modern Backends',
    'WhatsApp Business APIs',
    'Escrow Architectures',
  ];

  const systems = [
    {
      title: 'City Business Discovery Engine',
      category: 'Automated Lead Extraction',
      icon: MapPin,
      href: '/work',
    },
    {
      title: 'Personalized Outreach System',
      category: 'Multi-Channel Messaging',
      icon: MessageSquare,
      href: '/work',
    },
    {
      title: 'Modern High-Converting Websites',
      category: 'Web Development & Booking',
      icon: Globe,
      href: '/work',
    },
    {
      title: 'Local Business Growth Automation',
      category: 'Customer Acquisition Engine',
      icon: TrendingUp,
      href: '/work',
    },
    {
      title: 'Autonomous Video & Telegram Suite',
      category: 'AI Software & Bots',
      icon: Cpu,
      href: '/work',
    },
  ];

  return (
    <section className="w-full bg-[#FAF7FF] text-[#1E1B4B] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#EAE3FA]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Pre-header */}
        <div className="flex items-center justify-between border-b border-[#EAE3FA] pb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C5DFA] animate-ping" />
            <span className="text-xs font-mono font-bold text-[#6D4AFF] uppercase tracking-wider">
              FOUNDER SPOTLIGHT // CHIEF SYSTEMS ARCHITECT
            </span>
          </div>
          <span className="text-xs font-mono text-slate-500 hidden sm:inline-block">
            Rock Automations Leadership
          </span>
        </div>

        {/* Main 3-Column Container */}
        <div className="bg-gradient-to-br from-white via-[#FAF7FF] to-[#FFF5F7] rounded-2xl sm:rounded-3xl border border-violet-200 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Subtle Radiant Amber Glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#F2EEFF] rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column: Abhishek Kumar's Real Photo */}
            <div className="lg:col-span-4 flex flex-col items-center">
              <div className="relative w-full max-w-[300px] aspect-4/5 rounded-2xl overflow-hidden border-2 border-violet-300 shadow-2xl shadow-violet-500/20 bg-[#F5F2FF] group">
                <Image
                  src="/images/abhishek-kumar.png"
                  alt="Abhishek Kumar - Founder of Rock Automations"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                
                {/* Gradient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Founder Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-violet-200 shadow-lg text-[#1E1B4B] text-xs">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#6D4AFF]" />
                    <span className="font-bold text-[#1E1B4B]">Abhishek Kumar</span>
                  </div>
                  <span className="text-[10px] font-mono uppercase bg-[#F2EEFF] text-[#6D4AFF] font-bold px-2 py-0.5 rounded border border-violet-200">
                    Founder
                  </span>
                </div>
              </div>

              {/* Motto quote */}
              <p className="text-[11px] text-[#6D4AFF] font-mono text-center mt-3">
                "Ideas + AI = Real Products"
              </p>
            </div>

            {/* Center Column: Bio, Vision & Actions */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-xs font-mono font-bold text-[#6D4AFF] mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
                  <span>FOUNDER & CHIEF SYSTEMS ARCHITECT</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
                  Abhishek Kumar
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#6D4AFF] mt-1">
                  Founder &amp; Chief Systems Architect &bull; ROCK AUTOMATIONS
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ROCK AUTOMATIONS is built around one goal: using software, automation and AI to remove repetitive work and create scalable digital systems for modern businesses.
              </p>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#EAE3FA] text-[11px] font-semibold text-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Connect Links & WhatsApp */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20discuss%20an%20automation%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-extrabold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/the-abhiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-violet-50 text-xs font-semibold text-slate-700 hover:text-[#1E1B4B] border border-violet-200 hover:border-[#7C5DFA] flex items-center gap-2 transition-all cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5 fill-[#0A66C2]" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                  </svg>
                  <span>Connect on LinkedIn &rarr;</span>
                </a>
              </div>

            </div>

            {/* Right Column: Selected Systems Built by Abhishek */}
            <div className="lg:col-span-3 bg-white/90 rounded-2xl border border-[#EAE3FA] shadow-sm p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#EAE3FA] pb-3">
                <h3 className="text-xs font-bold text-[#1E1B4B] uppercase tracking-wide flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C5DFA]" />
                  <span>Production Systems</span>
                </h3>
                <Link
                  href="/work"
                  className="text-xs font-bold text-[#6D4AFF] hover:text-[#5B3DF5]"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-2">
                {systems.map((s, idx) => {
                  const Icon = s.icon;
                  return (
                    <Link
                      key={idx}
                      href={s.href}
                      className="group flex items-center justify-between p-2.5 rounded-xl bg-white hover:bg-[#F4F0FF] border border-[#EAE3FA] hover:border-violet-300 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#F2EEFF] text-[#6D4AFF] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-700 truncate group-hover:text-[#5B3DF5] transition-colors">
                            {s.title}
                          </p>
                          <p className="text-[10px] text-slate-500 font-medium">
                            {s.category}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-[#5B3DF5] transition-colors shrink-0 ml-1" />
                    </Link>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
