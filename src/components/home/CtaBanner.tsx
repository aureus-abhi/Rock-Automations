'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="w-full bg-[#FAF7FF] py-14 px-4 sm:px-6 lg:px-8 border-t border-[#EAE3FA] text-[#1E1B4B]">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#F4EEFF] via-[#FFF6F2] to-[#EEFBF6] border-2 border-violet-300 p-8 sm:p-14 shadow-2xl shadow-violet-500/10">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F2EEFF] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center justify-between">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
                <span>MORE LEADS &bull; MORE CUSTOMERS &bull; MORE GROWTH</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1E1B4B] leading-tight">
                Ready to Automate Your Client Acquisition?
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-normal max-w-xl">
                Let's deploy your city scraper, multi-channel messaging engine, and modern web funnel. Stop chasing clients manually.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm flex items-center gap-2.5 shadow-lg shadow-green-500/20 transition-all hover:scale-105"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Let's Grow Together &bull; Chat on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  href="/start-project"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-bold text-sm flex items-center gap-2 transition-all hover:scale-105 shadow-md shadow-violet-500/20"
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>

            {/* Right Slogan Box */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="p-6 rounded-2xl bg-white/85 backdrop-blur-md border border-violet-200 shadow-sm text-right space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-[#6D4AFF] font-bold block">
                  ROCK AUTOMATIONS
                </span>
                <p className="text-xl sm:text-2xl font-black text-[#1E1B4B] italic tracking-tight">
                  "Your Growth, Our Automation"
                </p>
                <p className="text-xs text-slate-500 font-mono">
                  Founded by Abhishek Kumar
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
