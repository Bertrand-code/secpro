import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1e293b,transparent_60%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/10 via-slate-950/70 to-slate-950"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 container mx-auto px-6 pt-28 pb-24 text-center"
      >
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
          Trusted security automation
        </div>
        <h1 className="mx-auto max-w-5xl text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight">
          <span className="block text-white">Enterprise Security Platform</span>
          <span className="block bg-gradient-to-r from-red-400 to-orange-300 bg-clip-text text-transparent">
            AI-Powered. Comprehensive.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg md:text-xl text-slate-300">
          SecPro delivers AI-driven security scanning, offensive & defensive security operations, GRC compliance, and API
          security—all in one unified platform. From code vulnerability detection to board-level reporting.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#trial"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-red-500/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-500"
          >
            <span>Start Free Trial</span>
            <ArrowRight size={18} />
          </a>
          <a
            href="#platform"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-red-500 hover:text-white"
          >
            Explore the platform
          </a>
        </div>
      </motion.div>
    </section>
  );
}