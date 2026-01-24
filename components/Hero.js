import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1e293b,transparent_60%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/10 via-slate-950/70 to-slate-950"></div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 container mx-auto px-6 pb-16 pt-20 lg:pt-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="text-center lg:text-left">
            <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-200 lg:mx-0">
              Trusted security automation
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight text-white">
              Enterprise Security Platform
              <span className="mt-2 block bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">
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
                className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-500"
              >
                <span>Start Free Trial</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#platform"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-red-500 hover:text-white"
              >
                Explore the platform
              </a>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Threats blocked', value: '99.9%' },
                { label: 'MTTR reduction', value: '62%' },
                { label: 'Compliance coverage', value: '100%' }
              ].map((item) => (
                <div key={item.label} className="glass-card px-4 py-3 text-center">
                  <p className="text-2xl font-semibold text-white">{item.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-6 h-full w-full rounded-[32px] bg-gradient-to-br from-red-500/20 via-transparent to-blue-500/10 blur-2xl"></div>
            <div className="relative overflow-hidden rounded-[32px] border border-slate-800/70 shadow-2xl shadow-black/50">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80"
                alt="Security operations center"
                className="h-72 w-full object-cover md:h-96"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3 rounded-2xl border border-slate-800/70 bg-slate-950/70 p-4 backdrop-blur">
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