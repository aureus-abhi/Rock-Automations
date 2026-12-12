'use client';

import React from 'react';
import { 
  MapPin, 
  MessageSquare, 
  Globe, 
  TrendingUp,
  Sparkles
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '1',
      word: 'FIND',
      title: 'Find Businesses',
      desc: 'Automatically discover local businesses across targeted cities, locations, and high-margin niches.',
      icon: MapPin,
      cardStyle: 'bg-[#F4F0FF] border-[#E4DBFF] hover:border-[#7C5DFA]',
      iconStyle: 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-md shadow-violet-500/25',
      accentText: 'text-[#6D4AFF]',
    },
    {
      num: '2',
      word: 'MESSAGE',
      title: 'Send Messages',
      desc: 'Deploy high-converting personalized outreach via WhatsApp & Email to generate direct warm inquiries.',
      icon: MessageSquare,
      cardStyle: 'bg-[#FFF1F4] border-[#FFD9E3] hover:border-[#FB7185]',
      iconStyle: 'bg-gradient-to-br from-[#FB7185] to-[#F43F5E] text-white shadow-md shadow-rose-500/25',
      accentText: 'text-[#E11D48]',
    },
    {
      num: '3',
      word: 'BUILD',
      title: 'Build Websites',
      desc: 'Deliver modern, ultra-fast, mobile-optimized websites & booking funnels that convert visitors into buyers.',
      icon: Globe,
      cardStyle: 'bg-[#FFF9EB] border-[#FDE6B0] hover:border-[#F59E0B]',
      iconStyle: 'bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-white shadow-md shadow-amber-500/25',
      accentText: 'text-[#D97706]',
    },
    {
      num: '4',
      word: 'GROW',
      title: 'Get More Customers',
      desc: 'Automate ongoing customer acquisition so business owners enjoy predictable weekly revenue growth.',
      icon: TrendingUp,
      cardStyle: 'bg-[#ECFDF5] border-[#BDEFD6] hover:border-[#10B981]',
      iconStyle: 'bg-gradient-to-br from-[#34D399] to-[#10B981] text-white shadow-md shadow-emerald-500/25',
      accentText: 'text-[#059669]',
    },
  ];

  return (
    <section className="w-full bg-[#FAF7FF] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#EAE3FA] text-[#1E1B4B]">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-xs font-mono font-bold text-[#6D4AFF] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
            <span>HOW ROCK AUTOMATIONS WORKS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1B4B] tracking-tight">
            Find • Message • Build • Grow
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-normal">
            Our 4-step autonomous acquisition pipeline designed for modern enterprise scaling.
          </p>
        </div>

        {/* 4-Step Connected Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className={`${step.cardStyle} rounded-3xl border p-6 shadow-[0_12px_32px_-12px_rgba(109,40,217,0.1)] hover:shadow-xl hover:-translate-y-0.5 flex flex-col justify-between transition-all group`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm transition-transform group-hover:scale-105 ${step.iconStyle}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className={`text-xs font-mono font-extrabold ${step.accentText}`}>
                      STEP 0{step.num}
                    </span>
                  </div>

                  <span className={`text-[10px] font-mono font-bold tracking-widest uppercase block mb-1 ${step.accentText}`}>
                    {step.word}
                  </span>
                  <h3 className="text-base font-extrabold text-[#1E1B4B] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-normal mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/80 flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>100% Automated Workflow</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
