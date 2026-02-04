import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Building, BrainCircuit } from 'lucide-react';

const serviceItems = [
  {
    icon: Target,
    title: 'AI Security',
    description: 'Advanced AI-powered threat detection, anomaly identification, and predictive security analytics to stay ahead of emerging threats.',
    image: 'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=800&q=80',
    tags: ['AI-augmented', 'Proactive']
  },
  {
    icon: Users,
    title: 'API Security & Exploits',
    description: 'Comprehensive API security testing, vulnerability discovery, and exploit analysis to secure your API endpoints and integrations.',
    image: 'https://images.unsplash.com/photo-1557597774-9d6a8e25b0a3?auto=format&fit=crop&w=800&q=80',
    tags: ['Shift-left', 'Runtime']
  },
  {
    icon: Building,
    title: 'Penetration Testing',
    description: 'Full-spectrum offensive security testing across networks, applications, cloud infrastructure, and mobile platforms.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    tags: ['Adversary-led', 'Validated']
  },
  {
    icon: BrainCircuit,
    title: 'Red Team Operations',
    description: 'Real-world attack simulations combining technical exploits, social engineering, and physical security assessments.',
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=800&q=80',
    tags: ['Full-scope', 'Executive-ready']
  },
];

const cardVariants = {
  offscreen: {
    y: 50,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      bounce: 0.4,
      duration: 0.8,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="section-shell border-t border-slate-800/80">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Core Security Services</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Comprehensive security solutions powered by AI and delivered by expert security professionals.
          </p>
          <div className="accent-line mx-auto"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceItems.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: true, amount: 0.5 }}
              className="glass-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/70 hover:shadow-xl hover:shadow-cyan-500/10 group"
            >
              <div className="mb-6 overflow-hidden rounded-2xl border border-slate-800/70">
                <img
                  src={item.image}
                  alt={`${item.title} illustration`}
                  className="h-20 w-full object-cover md:h-24"
                  loading="lazy"
                />
              </div>
              <div className="mb-6">
                <item.icon className="h-10 w-10 text-cyan-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
              <div className="mb-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}