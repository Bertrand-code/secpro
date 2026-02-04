import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { secproClient } from '@/lib/secproClient';
import { CheckCircle, Loader2 } from 'lucide-react';

export default function TrialRequest() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    interestedIn: '',
    companySize: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.interestedIn) {
      setStatus('error');
      return;
    }

    setStatus('loading');

    try {
      await secproClient.entities.TrialRequest.create(formData);
      setStatus('success');
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        interestedIn: '',
        companySize: '',
        message: '',
      });
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="trial" className="section-shell border-t border-slate-800/80">
      <div className="section-container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title mb-4">Start Your Free Trial</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Experience the full power of SecPro. No credit card required. Get instant access to all platform features.
          </p>
        </motion.div>

        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {[
            { title: 'No credit card', description: 'Get full access without payment info.' },
            { title: '48-hour onboarding', description: 'Launch scans in under two days.' },
            { title: 'Dedicated security lead', description: 'Expert guidance for your first scans.' }
          ].map((benefit) => (
            <div key={benefit.title} className="glass-card p-5">
              <p className="text-sm font-semibold text-white">{benefit.title}</p>
              <p className="mt-2 text-sm text-slate-400">{benefit.description}</p>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          {status === 'success' ? (
            <div className="text-center py-12">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Request Submitted!</h3>
              <p className="text-gray-400 mb-6">
                We'll review your trial request and send you access credentials within 24 hours.
              </p>
              <Button onClick={() => setStatus('idle')} className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                Submit Another Request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <Input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Work Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company Name
                  </label>
                  <Input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Interested In *
                  </label>
                  <Select onValueChange={(value) => handleSelectChange('interestedIn', value)} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="defensive_security">Defensive Security</SelectItem>
                      <SelectItem value="offensive_security">Offensive Security</SelectItem>
                      <SelectItem value="code_scanning">Code Scanning</SelectItem>
                      <SelectItem value="grc_services">GRC Services</SelectItem>
                      <SelectItem value="api_security">API Security</SelectItem>
                      <SelectItem value="full_platform">Full Platform</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company Size
                  </label>
                  <Select onValueChange={(value) => handleSelectChange('companySize', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-50">1-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201-1000">201-1000 employees</SelectItem>
                      <SelectItem value="1000+">1000+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Tell us about your security needs
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                    className="h-32"
                />
              </div>

              {status === 'error' && (
                <div className="bg-red-900/20 border border-red-900/50 text-red-400 px-4 py-3 rounded">
                  Please fill in all required fields.
                </div>
              )}

              <Button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-6 text-lg"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Start Free Trial'
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}