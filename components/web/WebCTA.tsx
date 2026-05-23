'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, ArrowRight, Check, Globe, MessageCircle } from 'lucide-react';

export default function WebCTA() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-dark via-black to-sky-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-blue/8 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-sky-accent/5 blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Live indicator */}
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/30 rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-sky-accent animate-pulse" />
            <span className="text-sky-accent text-sm font-semibold">Slots beschikbaar deze week</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-white mb-6">
            Klaar Voor Je{' '}
            <span className="text-sky-accent text-glow">Gratis</span>
            <br />Website Preview?
          </h2>

          <p className="text-sky-light text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            In 15 minuten zie je hoe jouw droomwebsite eruit ziet. Volledig gratis, volledig vrijblijvend.
          </p>

          {/* What's included */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14 max-w-2xl mx-auto">
            {[
              { icon: Globe, label: 'Live website preview', color: '#E8FF47' },
              { icon: Calendar, label: '15 min call', color: '#4A9EFF' },
              { icon: Check, label: 'Geen kosten', color: '#B4FF4A' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center justify-center gap-3 bg-sky-card border border-sky-border rounded-2xl py-4 px-5">
                <Icon size={16} style={{ color }} />
                <span className="text-white text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>

          {/* Email form */}
          {!submitted ? (
            <motion.form
              onSubmit={handleSubmit}
              className="glass border border-sky-border rounded-3xl p-8 max-w-xl mx-auto mb-8"
            >
              <p className="text-white font-semibold mb-6 text-lg">Reserve je gratis slot</p>
              <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jouw@email.nl"
                  required
                  className="flex-1 bg-white/5 border border-sky-border rounded-xl px-5 py-4 text-white placeholder:text-sky-muted focus:outline-none focus:border-sky-accent transition-colors text-sm"
                />
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-sky-accent text-sky-dark px-6 py-4 rounded-xl font-bold text-sm flex items-center gap-2 whitespace-nowrap"
                >
                  Reserve Slot
                  <ArrowRight size={14} />
                </motion.button>
              </div>
              <p className="text-sky-muted text-xs">
                Of plan direct in via Calendly:
              </p>
              <a
                href="https://calendly.com/wearesky/website-preview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sky-accent text-sm font-semibold mt-2 hover:underline"
              >
                <Calendar size={14} />
                Klik hier voor Calendly →
              </a>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass border border-sky-accent/40 rounded-3xl p-10 max-w-xl mx-auto mb-8"
            >
              <div className="w-16 h-16 rounded-full bg-sky-accent/20 border border-sky-accent flex items-center justify-center mx-auto mb-4">
                <Check size={28} className="text-sky-accent" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-3">Je slot is gereserveerd!</h3>
              <p className="text-sky-muted text-sm mb-6">
                We nemen binnen 24 uur contact op via <span className="text-sky-accent">{email}</span> om je call in te plannen.
              </p>
              <a
                href="https://calendly.com/wearesky/website-preview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sky-accent text-sky-dark px-6 py-3 rounded-xl text-sm font-bold"
              >
                <Calendar size={14} />
                Plan direct via Calendly
              </a>
            </motion.div>
          )}

          {/* Alternative CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://calendly.com/wearesky/website-preview"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:border-sky-accent hover:text-sky-accent transition-all duration-300"
            >
              <Calendar size={18} />
              Direct via Calendly
            </a>
            <a
              href="https://wa.me/34600000000?text=Hoi! Ik wil graag een gratis website preview."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:border-sky-accent hover:text-sky-accent transition-all duration-300"
            >
              <MessageCircle size={18} />
              WhatsApp ons
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
