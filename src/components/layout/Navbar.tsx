'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCurrency } from '@/context/CurrencyContext';
import { 
  Menu, 
  X, 
  ArrowRight, 
  User, 
  LogOut,
  MessageCircle,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { currency, toggleCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Results', href: '/work' },
    { label: 'Talent', href: '/talent' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  const getDashboardHref = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN') return '/blast';
    if (user.role === 'PROFESSIONAL') return '/professional/dashboard';
    return '/client/dashboard';
  };

  return (
    <header className="sticky top-0 z-50 w-full overflow-x-clip bg-white/90 backdrop-blur-md border-b border-[#EAE3FA] shadow-sm text-[#1E1B4B]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        
        {/* Brand Identity - ROCK AUTOMATIONS */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 shrink-0">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-[#7C5DFA] shadow-md shadow-violet-500/20 bg-[#F5F2FF] shrink-0">
            <Image
              src="/images/rock-automations-logo.png"
              alt="Rock Automations Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <span className="font-black text-base sm:text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#7C5DFA] via-[#6366F1] to-[#EC4899]">
                ROCK
              </span>
              <span className="font-extrabold text-base sm:text-xl tracking-tight text-[#1E1B4B]">
                AUTOMATIONS
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#6D4AFF] font-semibold uppercase truncate">
              By Abhishek Kumar
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'text-[#6D4AFF] bg-[#F2EEFF] border border-[#EAE3FA]'
                    : 'text-slate-600 hover:text-[#1E1B4B] hover:bg-[#F2EEFF]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop CTA Actions */}
        <div className="hidden lg:flex items-center space-x-2.5 shrink-0">
          {/* Currency Switcher */}
          <button
            onClick={toggleCurrency}
            aria-label="Toggle currency"
            className="px-2.5 py-1.5 rounded-lg border border-violet-200 bg-white text-xs font-mono font-bold text-[#6D4AFF] hover:border-[#7C5DFA] hover:bg-[#F2EEFF] transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#7C5DFA]"></span>
            <span>{currency === 'INR' ? '₹ INR' : '$ USD'}</span>
          </button>

          {/* WhatsApp Direct CTA */}
          <a
            href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-green-500/20 transition-all cursor-pointer shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>WhatsApp</span>
          </a>

          {/* User Auth state */}
          {user ? (
            <div className="flex items-center space-x-2">
              <Link
                href={getDashboardHref()}
                className="px-3 py-1.5 rounded-lg bg-white border border-violet-200 text-xs font-bold text-slate-700 hover:text-[#5B3DF5] hover:border-[#7C5DFA] flex items-center gap-1.5 transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#6D4AFF]" />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={logout}
                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-violet-50 transition-colors cursor-pointer"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                href="/login"
                className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-[#1E1B4B] transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#F2EEFF] text-[#6D4AFF] border border-violet-300 hover:border-[#7C5DFA] text-xs font-bold transition-all"
              >
                Register
              </Link>
              <Link
                href="/pricing"
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-violet-500/20 flex items-center gap-1 transition-all shrink-0"
              >
                <span>Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Mobile & Tablet Actions: WhatsApp Icon + Hamburger Toggle */}
        <div className="flex items-center lg:hidden space-x-2 shrink-0">
          <a
            href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 sm:p-2.5 rounded-xl bg-[#25D366] text-white font-bold shadow-md shadow-green-500/20"
            aria-label="WhatsApp Abhishek"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 sm:p-2.5 rounded-xl bg-white border border-[#EAE3FA] text-slate-700 hover:text-[#1E1B4B] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#6D4AFF]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7FF] border-b border-[#EAE3FA] px-4 pt-3 pb-6 space-y-3">
          {/* User Status in Mobile */}
          {user ? (
            <div className="p-3 rounded-2xl bg-white border border-violet-200 flex items-center justify-between">
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-[#1E1B4B] truncate block">{user.email}</span>
                </div>
                <span className="text-[10px] font-mono text-[#6D4AFF] uppercase tracking-wider">
                  Role: {user.role}
                </span>
              </div>
              <button
                onClick={() => { setMobileMenuOpen(false); logout(); }}
                className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1 pb-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-xl bg-white border border-violet-200 text-slate-700 font-extrabold text-xs text-center uppercase tracking-wider hover:border-[#7C5DFA]"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] text-white font-black text-xs text-center uppercase tracking-wider shadow-md shadow-violet-500/20"
              >
                Create Account
              </Link>
            </div>
          )}

          {/* Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-bold transition ${
                  pathname === link.href
                    ? 'text-[#6D4AFF] bg-[#F2EEFF] border border-[#EAE3FA]'
                    : 'text-slate-700 hover:text-[#1E1B4B] hover:bg-[#F6F3FF]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <Link
                href={getDashboardHref()}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-extrabold text-[#6D4AFF] bg-[#F2EEFF] border border-violet-200 flex items-center justify-between"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          <div className="pt-3 border-t border-[#EAE3FA] space-y-3">
            <a
              href="https://wa.me/917323953042?text=Hi%20Abhishek,%20I%20want%20to%20grow%20my%20business%20with%20Rock%20Automations"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-[#25D366] text-white font-black text-xs flex items-center justify-center gap-2 shadow-md shadow-green-500/20"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="flex items-center justify-between pt-1">
              <button
                onClick={toggleCurrency}
                className="px-3 py-2 rounded-xl border border-violet-200 bg-white text-xs font-mono font-bold text-[#6D4AFF] flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5DFA]"></span>
                <span>Currency: {currency === 'INR' ? '₹ INR' : '$ USD'}</span>
              </button>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#7C5DFA] hover:bg-violet-400 text-white font-black text-xs uppercase tracking-wider"
              >
                View Pricing &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
