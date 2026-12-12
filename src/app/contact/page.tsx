'use client';

import React, { useState } from 'react';
import { MessageCircle, Mail, MapPin, Zap, CheckCircle2, Sparkles, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: <MessageCircle className="w-5 h-5 text-[#25D366]" />,
    label: 'WhatsApp Direct',
    value: 'Click to Chat Directly',
    href: 'https://wa.me/917323953042?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20automation%20services.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50 border-green-500/30',
  },
  {
    icon: <Mail className="w-5 h-5 text-[#6D4AFF]" />,
    label: 'Official Email',
    value: 'rockautomations@gmail.com',
    href: 'mailto:rockautomations@gmail.com',
    color: 'text-[#6D4AFF]',
    bg: 'bg-[#FFF8EB] border-violet-200',
  },
  {
    icon: <MapPin className="w-5 h-5 text-sky-600" />,
    label: 'Headquarters & Coverage',
    value: 'New Delhi / Pan-India',
    href: null,
    color: 'text-sky-600',
    bg: 'bg-sky-50 border-blue-500/30',
  },
];

const businessTypes = ['Salon', 'Restaurant', 'Gym', 'Clinic', 'E-Commerce', 'Real Estate', 'Coaching / Education', 'Other'];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi Abhishek! My name is ${formData.name}. I run a ${formData.businessType} business. My Phone/WhatsApp is ${formData.phone}. Message: ${formData.message}`;
    const url = `https://wa.me/917323953042?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FAF7FF] text-[#1E1B4B]">
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-400/15 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2EEFF] border border-violet-200 text-[#6D4AFF] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#6D4AFF]" />
            <span>CONNECT WITH US</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mt-2">
            Get In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5DFA] to-[#6366F1]">
              Touch
            </span>
          </h1>
          <p className="text-slate-700 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Let's discuss how intelligent automation can accelerate your business growth. We typically respond within{' '}
            <strong className="text-[#6D4AFF] font-bold">2 hours</strong>.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 pb-24 grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
        {/* LEFT: Contact Info */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          <h2 className="text-xl font-extrabold text-[#1E1B4B] mb-1">Contact Information</h2>

          {contactInfo.map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 p-5 rounded-2xl border ${item.bg} transition-all duration-200 hover:scale-[1.01]`}
            >
              <div className="mt-1 flex-shrink-0">{item.icon}</div>
              <div>
                <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-0.5">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className={`font-extrabold text-sm sm:text-base ${item.color} hover:underline`}
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className={`font-extrabold text-sm sm:text-base ${item.color}`}>{item.value}</p>
                )}
              </div>
            </div>
          ))}

          {/* WhatsApp quick button */}
          <a
            href="https://wa.me/917323953042?text=Hi!%20I%20want%20to%20know%20more%20about%20your%20automation%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black px-6 py-4 rounded-xl transition-all text-xs uppercase tracking-wider mt-2 shadow-lg shadow-green-500/20 active:scale-98 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Chat on WhatsApp Now</span>
          </a>

          {/* Response time note */}
          <div className="border border-violet-200 rounded-xl p-4 bg-[#F2EEFF] flex items-start gap-3">
            <Zap className="w-5 h-5 text-[#6D4AFF] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-700 leading-relaxed">
              <span className="font-extrabold text-[#6D4AFF]">Rapid Response Guarantee:</span> Weekdays 9:00 AM &ndash; 9:00 PM IST, our engineering team replies within 2 hours.
            </p>
          </div>
        </div>

        {/* RIGHT: Contact Form */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-[#EAE3FA] rounded-3xl p-8 shadow-2xl">
            <h2 className="text-xl font-extrabold text-[#1E1B4B] mb-6">Send Us a Direct Message</h2>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-[#1E1B4B]">Opening in WhatsApp!</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Your message has been formatted for WhatsApp. Abhishek Kumar or our engineering lead will respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-[#6D4AFF] text-xs font-bold uppercase tracking-wider underline hover:text-[#5B3DF5] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="name">
                    Your Name <span className="text-[#6D4AFF]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7FF] border border-[#EAE3FA] focus:border-[#7C5DFA] text-[#1E1B4B] placeholder-slate-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="phone">
                    Phone / WhatsApp Number <span className="text-[#6D4AFF]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7FF] border border-[#EAE3FA] focus:border-[#7C5DFA] text-[#1E1B4B] placeholder-slate-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                  />
                </div>

                {/* Business Type */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="businessType">
                    Business Category <span className="text-[#6D4AFF]">*</span>
                  </label>
                  <select
                    id="businessType"
                    name="businessType"
                    required
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7FF] border border-[#EAE3FA] focus:border-[#7C5DFA] text-[#1E1B4B] rounded-xl px-4 py-3 text-sm outline-none transition-colors cursor-pointer"
                  >
                    <option value="" disabled className="text-slate-500">
                      Select your business type...
                    </option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type} className="bg-white text-[#1E1B4B]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2" htmlFor="message">
                    What Would You Like to Automate?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Describe your business and growth objectives — lead discovery, AI outreach, or web systems?"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-[#FAF7FF] border border-[#EAE3FA] focus:border-[#7C5DFA] text-[#1E1B4B] placeholder-slate-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#7C5DFA] to-[#6366F1] hover:from-[#6D4AFF] hover:to-[#4F46E5] text-white font-black uppercase tracking-wider px-8 py-3.5 rounded-xl transition-all text-xs mt-2 shadow-lg shadow-violet-500/20 active:scale-98 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-white" />
                  <span>Send Message via WhatsApp</span>
                </button>

                <p className="text-xs text-slate-500 text-center">
                  Submitting this form connects you directly to our WhatsApp support channel.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
