'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Search, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';
import { useCurrency } from '@/context/CurrencyContext';

export default function MarketplacePreview() {
  const { formatPrice } = useCurrency();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'Outreach',
    'Automation',
    'Websites',
    'AI Engines',
    'Growth',
  ];

  const allTalent = [
    {
      id: 'sarah-wilson',
      name: 'Sarah Wilson',
      role: 'High-Converting UI/UX & Web',
      category: 'Websites',
      rating: 4.8,
      reviewsCount: 34,
      hourlyRate: 35,
      avatar: '/images/talent-sarah.jpg',
      username: 'sarahwilson',
    },
    {
      id: 'david-chen',
      name: 'David Chen',
      role: 'Full-Stack Next.js Architect',
      category: 'Websites',
      rating: 4.7,
      reviewsCount: 18,
      hourlyRate: 45,
      avatar: '/images/talent-david.jpg',
      username: 'davidchen',
    },
    {
      id: 'maria-garcia',
      name: 'Maria Garcia',
      role: 'Cold Outreach & Copy Specialist',
      category: 'Outreach',
      rating: 4.9,
      reviewsCount: 52,
      hourlyRate: 30,
      avatar: '/images/talent-maria.jpg',
      username: 'mariagarcia',
    },
    {
      id: 'james-smith',
      name: 'James Smith',
      role: 'Automation & Scraping Engineer',
      category: 'Automation',
      rating: 4.9,
      reviewsCount: 26,
      hourlyRate: 50,
      avatar: '/images/talent-james.jpg',
      username: 'jamessmith',
    },
  ];

  const filteredTalent = allTalent.filter((t) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      t.category.toLowerCase() === selectedCategory.toLowerCase() ||
      t.role.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="w-full bg-[#FAF7FF] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#EAE3FA] text-[#1E1B4B] overflow-x-clip">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Section Header */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#6D4AFF] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
            <span>VERIFIED SPECIALIST NETWORK</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B4B] tracking-tight">
            Hire Verified Automation & Web Specialists
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-normal">
            Handpicked, identity-vetted talent under Rock Automations standards with 20% capped platform fees and 100% escrow protection.
          </p>
        </div>

        {/* Search & Category Filter Box */}
        <div className="bg-white rounded-2xl border border-[#EAE3FA] p-6 space-y-5 shadow-xl">
          
          {/* Search Input Bar */}
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills, services or specialists..."
              className="w-full pl-4 pr-14 py-3 rounded-xl bg-white border border-[#EAE3FA] text-xs sm:text-sm text-[#1E1B4B] placeholder:text-slate-500 focus:outline-none focus:border-[#7C5DFA] transition-all"
            />
            <button
              type="button"
              className="absolute right-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-bold transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#7C5DFA] text-white font-bold shadow-md shadow-violet-500/20'
                      : 'bg-white hover:bg-[#F4F0FF] text-slate-600 border border-[#EAE3FA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Talent Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-3">
            {filteredTalent.length > 0 ? (
              filteredTalent.map((talent) => (
                <div
                  key={talent.id}
                  className="bg-[#F8F5FF] rounded-2xl border border-[#EAE3FA] hover:border-violet-300 p-4 shadow-md transition-all flex flex-col items-center text-center relative group"
                >
                  {/* Verified Indicator Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 text-[10px] font-mono text-emerald-600" title="Identity & Repository Verified">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>

                  {/* Avatar Photo */}
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-violet-200 mb-3 group- transition-transform bg-white">
                    <Image
                      src={talent.avatar}
                      alt={talent.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Name and Role */}
                  <h3 className="text-xs sm:text-sm font-bold text-[#1E1B4B]">
                    {talent.name}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {talent.role}
                  </p>

                  {/* Star Rating */}
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#6D4AFF] mt-2">
                    <Star className="w-3 h-3 fill-amber-400 text-[#6D4AFF]" />
                    <span>{talent.rating.toFixed(1)}</span>
                    <span className="text-slate-500 font-normal">({talent.reviewsCount})</span>
                  </div>

                  {/* Rate and View Profile CTA */}
                  <div className="w-full flex items-center justify-between mt-4 pt-3 border-t border-[#EAE3FA]">
                    <span className="text-xs font-bold text-[#6D4AFF] font-mono">
                      {formatPrice(talent.hourlyRate)}<span className="text-[10px] text-slate-500 font-normal">/hr</span>
                    </span>

                    <Link
                      href="/talent"
                      className="w-7 h-7 rounded-full bg-[#F2EEFF] hover:bg-[#7C5DFA] text-slate-600 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-8 text-center text-xs text-slate-500">
                No specialists found matching your filter. Try another keyword or browse all talent.
              </div>
            )}
          </div>

          {/* Browse All Talent Link */}
          <div className="text-center pt-2">
            <Link
              href="/talent"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D4AFF] hover:text-[#5B3DF5]"
            >
              <span>Explore All Verified Specialists in Directory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
