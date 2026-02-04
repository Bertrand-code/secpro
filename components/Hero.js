import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const trustMarks = ['Northwind', 'Orion Labs', 'BluePeak', 'Atlas Health', 'Vantage'];

  return (
    <section className="relative overflow-hidden bg-[#05070d]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0b1c31,transparent_60%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-[#05070d]/70 to-[#05070d]"></div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 container mx-auto px-6 pb-16 pt-20 lg:pt-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="text-center lg:text-left">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200 lg:mx-0">
              Trusted security automation
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight text-white">
              Enterprise Security Platform
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                AI-Powered. Comprehensive.
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-300">
              SecPro delivers AI-driven security scanning, offensive & defensive security operations, GRC compliance, and
              API security—all in one unified platform. From code vulnerability detection to board-level reporting.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#trial"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-8 py-4 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#platform"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-400 hover:text-white"
              >
                Explore the platform
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-slate-500 lg:justify-start">
              <span className="text-slate-400">Trusted by</span>
              {trustMarks.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-slate-800/70 bg-slate-900/60 px-3 py-1 text-[0.6rem] font-semibold text-slate-300"
                >
                  {brand}
                </span>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Threats blocked', value: '99.9%' },
                { label: 'MTTR reduction', value: '62%' },
                { label: 'Compliance coverage', value: '100%' }
              ].map((item) => (
                <div key={item.label} className="glass-card px-4 py-3 text-center shadow-lg shadow-cyan-500/10">
                  <p className="text-2xl font-semibold text-white">{item.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-6 h-full w-full rounded-[32px] bg-gradient-to-br from-cyan-500/20 via-transparent to-indigo-500/15 blur-2xl"></div>
            <div className="absolute -right-4 top-6 hidden items-center gap-3 rounded-2xl border border-cyan-500/20 bg-slate-950/70 px-4 py-3 text-xs text-slate-200 shadow-lg shadow-cyan-500/10 backdrop-blur md:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span>24/7 SOC coverage</span>
            </div>
            <div className="relative overflow-hidden rounded-[32px] border border-slate-800/70 shadow-2xl shadow-black/50">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80"
                alt="Security operations center"
                className="h-64 w-full object-cover md:h-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070d]/85 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3 rounded-2xl border border-slate-800/70 bg-[#05070d]/70 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-white">Live Security Posture</p>
                <div className="grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
                  <div className="rounded-xl bg-slate-900/70 p-2">Zero Trust</div>
                  <div className="rounded-xl bg-slate-900/70 p-2">AI Scanning</div>
                  <div className="rounded-xl bg-slate-900/70 p-2">SOC Coverage</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}