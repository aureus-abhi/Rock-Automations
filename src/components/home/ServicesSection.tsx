'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  MessageSquare, 
  Globe, 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      id: '01',
      action: 'FIND',
      title: 'FIND — Lead Discovery & Market Intelligence',
      slug: '/services/lead-discovery',
      icon: Search,
      description: 'Discover the right businesses, prospects and opportunities across cities, industries and target markets.',
      features: [
        'Business Discovery',
        'Lead Filtering',
        'Location Targeting',
        'Contact Research',
        'Market Segmentation',
      ],
      tag: 'DISCOVERY',
      tint: 'hover:border-violet-300',
      iconStyle: 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white shadow-md shadow-violet-500/25',
      pillStyle: 'bg-[#F2EEFF] border-violet-200 text-[#6D4AFF]',
    },
    {
      id: '02',
      action: 'ENGAGE',
      title: 'ENGAGE — AI Outreach & Follow-Up',
      slug: '/services/ai-outreach',
      icon: MessageSquare,
      description: 'Connect with potential customers through personalized, structured and scalable outreach workflows.',
      features: [
        'AI-Powered Messaging',
        'Personalization',
        'Follow-Up Automation',
        'Lead Qualification',
        'Outreach Campaigns',
      ],
      tag: 'OUTREACH',
      tint: 'hover:border-rose-300',
      iconStyle: 'bg-gradient-to-br from-[#FB7185] to-[#F43F5E] text-white shadow-md shadow-rose-500/25',
      pillStyle: 'bg-[#FFF1F4] border-rose-200 text-[#E11D48]',
    },
    {
      id: '03',
      action: 'BUILD',
      title: 'BUILD — Websites & Digital Experiences',
      slug: '/services/web-development',
      icon: Globe,
      description: 'Build fast, modern and conversion-focused websites designed to turn visitors into enquiries and customers.',
      features: [
        'Business Websites',
        'Landing Pages',
        'Mobile Optimization',
        'WhatsApp Integration',
        'SEO Foundations',
      ],
      tag: 'DIGITAL',
      tint: 'hover:border-amber-300',
      iconStyle: 'bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] text-white shadow-md shadow-amber-500/25',
      pillStyle: 'bg-[#FFF9EB] border-amber-200 text-[#D97706]',
    },
    {
      id: '04',
      action: 'AUTOMATE',
      title: 'AUTOMATE — Business Process Automation',
      slug: '/services/business-automation',
      icon: Zap,
      description: 'Automate repetitive business workflows so teams can spend more time serving customers and closing opportunities.',
      features: [
        'Workflow Automation',
        'Lead Management',
        'Notifications',
        'Data Synchronization',
        'Custom Business Automations',
      ],
      tag: 'WORKFLOW',
      tint: 'hover:border-sky-300',
      iconStyle: 'bg-gradient-to-br from-[#38BDF8] to-[#3B82F6] text-white shadow-md shadow-sky-500/25',
      pillStyle: 'bg-[#F0F9FF] border-sky-200 text-[#0284C7]',
    },
    {
      id: '05',
      action: 'GROW',
      title: 'GROW — Analytics & Retention',
      slug: '/services/analytics-retention',
      icon: TrendingUp,
      description: 'Turn incoming opportunities into measurable growth with analytics, customer follow-up and retention workflows.',
      features: [
        'Lead Tracking',
        'Analytics',
        'Customer Follow-Up',
        'Retention Automation',
        'Performance Insights',
      ],
      tag: 'RETENTION',
      tint: 'hover:border-emerald-300',
      iconStyle: 'bg-gradient-to-br from-[#34D399] to-[#10B981] text-white shadow-md shadow-emerald-500/25',
      pillStyle: 'bg-[#ECFDF5] border-emerald-200 text-[#059669]',
    },
  ];

  return (
    <section className="w-full bg-[#FAF7FF] py-20 px-4 sm:px-6 lg:px-8 border-t border-[#EAE3FA] text-[#1E1B4B]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
            <span>STANDARDIZED CAPABILITIES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1E1B4B] tracking-tight leading-tight">
            Our Services
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Automation systems designed to help businesses find opportunities, engage prospects, build a stronger digital presence and grow.
          </p>
        </div>

        {/* 5-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.id}
                className={`bg-white rounded-3xl border border-[#EAE3FA] ${svc.tint} p-7 flex flex-col justify-between transition-all group shadow-[0_12px_32px_-12px_rgba(109,40,217,0.1)] hover:shadow-xl`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 ${svc.iconStyle}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border ${svc.pillStyle}`}>
                      SERVICE {svc.id}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-[#1E1B4B] group-hover:text-[#5B3DF5] transition-colors leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-normal mt-2 leading-relaxed">
                      {svc.description}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#EAE3FA]">
                    <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                      Key Highlights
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

                <div className="pt-6 mt-6 border-t border-[#EAE3FA]">
                  <Link
                    href={svc.slug}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F4F0FF] hover:bg-[#F2EEFF] border border-violet-200 hover:border-[#7C5DFA] text-[#6D4AFF] text-xs font-bold text-center transition-all flex items-center justify-center gap-1.5 group-hover:translate-x-0.5"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* 6th Card: Custom Solution Callout */}
          <div className="bg-gradient-to-br from-[#F4EEFF] via-[#FFF6F2] to-[#ECFDF5] rounded-3xl border border-violet-200 p-7 flex flex-col justify-between shadow-[0_12px_32px_-12px_rgba(124,93,250,0.16)]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF8A7A] to-[#FB7185] text-white flex items-center justify-center font-black shadow-md shadow-rose-500/25">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-[#6D4AFF] uppercase tracking-widest block mb-1">
                  CUSTOM ARCHITECTURES
                </span>
                <h3 className="text-lg font-extrabold text-[#1E1B4B]">
                  Need a Tailored System?
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  We engineer bespoke API integrations, specialized scrapers, custom dashboards, and multi-platform automation pipelines built precisely for your unique business logic.
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#EAE3FA]">
              <a
                href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20have%20a%20custom%20automation%20requirement"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#7C5DFA] hover:bg-violet-400 text-white text-xs font-black text-center transition-all flex items-center justify-center gap-1.5 shadow-md shadow-violet-500/20"
              >
                <span>Discuss Custom Requirements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
