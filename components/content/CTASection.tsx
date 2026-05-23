'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, ArrowRight, MessageCircle } from 'lucide-react';

export default function ContentCTA() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="cta" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-dark via-black to-sky-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-accent/8 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-sky-blue/5 blur-[100px] pointer-events-none" />

      {/* Dot pattern */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/30 rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 rounded-full bg-sky-accent animate-pulse" />
            <span className="text-sky-accent text-sm font-semibold">Beperkte slots beschikbaar</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-white mb-6">
            Klaar om te{' '}
            <span className="gradient-text text-glow">groeien</span>
            ?
          </h2>

          <p className="text-sky-light text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Plan een gratis strategie gesprek in met ons team. In 30 minuten ontdek je precies hoe Sky Agency jouw merk kan laten groeien.
          </p>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-14">
            {[
              '✓ 100% gratis',
              '✓ Geen verplichtingen',
              '✓ Directe inzichten',
              '✓ Persoonlijk advies',
            ].map((feat) => (
              <span key={feat} className="text-sky-light text-sm font-medium">{feat}</span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <motion.a
              href="https://calendly.com/wearesky/strategie-call"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="group relative overflow-hidden bg-sky-accent text-sky-dark px-10 py-5 rounded-full font-bold text-lg flex items-center gap-3 btn-shine shadow-2xl shadow-sky-accent/30"
            >
              <Calendar size={20} />
              Plan Strategie Call
              <motion.div
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ArrowRight size={18} />
              </motion.div>
            </motion.a>

            <motion.a
              href="https://wa.me/34600000000"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 text-white border border-white/20 px-10 py-5 rounded-full font-semibold text-lg hover:border-sky-accent hover:text-sky-accent transition-all duration-300"
            >
              <MessageCircle size={20} />
              WhatsApp ons
            </motion.a>
          </div>

          {/* Calendly embed placeholder */}
          <div className="glass border border-sky-border rounded-3xl p-8 max-w-2xl mx-auto">
            <p className="text-sky-muted text-sm mb-4">Of plan direct in:</p>
            {/* Inline calendly widget placeholder — replace with actual embed */}
            <div
              className="w-full h-16 rounded-2xl flex items-center justify-center cursor-pointer hover:border-sky-accent/50 transition-colors"
              style={{ background: 'rgba(232,255,71,0.05)', border: '1px dashed rgba(232,255,71,0.3)' }}
              onClick={() => window.open('https://calendly.com/wearesky/strategie-call', '_blank')}
            >
              <span className="text-sky-accent text-sm font-semibold flex items-center gap-2">
                <Calendar size={16} />
                Open Calendly Kalender →
              </span>
            </div>
            <p className="text-sky-muted text-xs mt-3">
              Vervang dit door een echte Calendly inline embed:{' '}
              <code className="text-sky-accent/60 text-xs">{'<InlineWidget url="https://calendly.com/…" />'}</code>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
