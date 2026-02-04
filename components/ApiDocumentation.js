import React from 'react';
import { motion } from 'framer-motion';
import { Code, Webhook, Lock, Zap } from 'lucide-react';

export default function ApiDocumentation() {
  const apiFeatures = [
    { icon: Code, title: 'RESTful API', description: 'Clean, intuitive REST endpoints' },
    { icon: Webhook, title: 'Webhooks', description: 'Real-time event notifications' },
    { icon: Lock, title: 'OAuth 2.0', description: 'Secure authentication' },
    { icon: Zap, title: 'Rate Limiting', description: 'Built-in throttling & quotas' },
  ];

  return (
    <section id="api" className="section-shell border-t border-slate-800/80">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-title">API & Integrations</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Integrate SecPro into your existing security stack. Our comprehensive API allows you to automate scans, retrieve results, and manage security operations programmatically.
          </p>
          <div className="accent-line mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4 mb-8">
              {apiFeatures.map((feature, index) => (
                <div key={index} className="glass-card p-6">
                  <feature.icon className="h-8 w-8 text-cyan-400 mb-3" />
                  <h4 className="font-bold text-white mb-1">{feature.title}</h4>
                  <p className="text-xs text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
            
            <div className="glass-card p-6">
              <h4 className="font-bold text-white mb-4">Popular Integrations</h4>
              <div className="grid grid-cols-3 gap-4">
                {['Jira', 'Slack', 'GitHub', 'Jenkins', 'Splunk', 'PagerDuty'].map(tool => (
                  <div key={tool} className="bg-slate-950/60 border border-slate-800 p-3 rounded-lg text-center">
                    <span className="text-sm text-slate-200">{tool}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card mt-6 p-5">
              <p className="text-sm font-semibold text-white">SDKs & CLI</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {['JavaScript', 'Python', 'Go', 'Java', 'Terraform'].map((sdk) => (
                  <span
                    key={sdk}
                    className="rounded-full border border-slate-800/70 bg-slate-900/60 px-3 py-1 text-xs text-slate-300"
                  >
                    {sdk}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 font-mono text-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
              <div className="w-3 h-3 rounded-full bg-indigo-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              <span className="ml-auto text-xs text-gray-500">API Example</span>
            </div>
            <pre className="text-slate-200 overflow-x-auto">
              <code>{`curl -X POST https://api.secpro.com/v1/scan \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "repository": "github.com/org/repo",
    "branch": "main",
    "scan_type": "full"
  }'

# Response
{
  "scan_id": "scn_1234567890",
  "status": "processing",
  "estimated_time": "5m",
  "webhook_url": "https://your-app.com/hook"
}`}</code>
            </pre>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="#trial"
            className="inline-block bg-cyan-400 text-slate-950 px-8 py-3 rounded-md font-semibold hover:bg-cyan-300 transition-colors"
          >
            Get API Access with Free Trial
          </a>
          <p className="mt-4 text-sm text-gray-500">Full API documentation available after signup</p>
        </motion.div>
      </div>
    </section>
  );
}