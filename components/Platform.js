import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Crosshair, BarChart3, Bug } from 'lucide-react';
import { createPageUrl } from '@/utils';

const platforms = [
  {
    icon: Shield,
    title: 'Defensive Security',
    description: 'Real-time threat detection, SOC operations, vulnerability management with AI-powered analytics and automated response capabilities.',
    features: ['24/7 Monitoring', 'Incident Response', 'Threat Intelligence', 'Custom Dashboards'],
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80',
    link: 'DefensiveDashboard'
  },
  {
    icon: Crosshair,
    title: 'Offensive Security',
    description: 'Penetration testing, red teaming, social engineering, and exploit development to test your defenses against real-world attacks.',
    features: ['Pen Testing', 'Red Team Ops', 'Social Engineering', 'Exploit Analysis'],
    image: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?auto=format&fit=crop&w=1200&q=80',
    link: 'OffensiveDashboard'
  },
  {
    icon: BarChart3,
    title: 'GRC & Compliance',
    description: 'Board-ready reports, PCI DSS assessments, vendor security reviews (TPRM), vulnerability management, and risk quantification.',
    features: ['PCI DSS Assessment', 'Vendor Reviews (TPRM)', 'Vulnerability Mgmt', 'Risk Quantification'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
  },
  {
    icon: Bug,
    title: 'AI Security Scanning',
    description: 'Upload or push code for automated security analysis. AI identifies vulnerabilities and provides severity-based resolution suggestions.',
    features: ['Code Analysis', 'API Security', 'Severity Scoring', 'Fix Recommendations'],
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1200&q=80'
  },
];

export default function Platform() {
  return (
    <section id="platform" className="section-shell border-t border-slate-800/80">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">The SecPro Platform</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Four integrated solutions working together to provide comprehensive security coverage for your organization.
          </p>
          <div className="accent-line mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {platforms.map((platform, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:border-red-500/60"
              onClick={() => platform.link && (window.location.href = createPageUrl(platform.link))}
            >
              <div className="mb-6 overflow-hidden rounded-2xl border border-slate-800/70">
                <img
                  src={platform.image}
                  alt={`${platform.title} illustration`}
                  className="h-28 w-full object-cover md:h-32"
                  loading="lazy"
                />
              </div>
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-red-600/15 p-3 rounded-xl">
                  <platform.icon className="h-8 w-8 text-red-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-white mb-2">{platform.title}</h3>
                  <p className="text-slate-300 mb-4">{platform.description}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {platform.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-slate-200">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}