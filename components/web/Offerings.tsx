'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle2, ArrowRight, Globe, Cpu } from 'lucide-react';

const freeItems = [
  '15-minuten video call',
  'Live website preview',
  'Design op maat',
  'Geen kosten, geen verplichtingen',
  'Inclusief SEO analyse',
  'Concurrentie analyse',
];

const customItems = [
  'Volledig custom design',
  'Next.js / React development',
  'SEO geoptimaliseerd vanaf dag 1',
  'AI-powered features integratie',
  'CMS naar keuze',
  'Performance monitoring',
  'Lifetime support beschikbaar',
  '3-7 werkdagen oplevering',
];

export default function Offerings() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="offerings" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Ons Aanbod</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Twee paden naar een{' '}
            <span className="gradient-text">perfecte website</span>
          </h2>
          <p className="text-sky-light text-lg max-w-2xl mx-auto">
            Begin gratis met een preview — of ga direct voor een volledig custom high-end website.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Free Preview */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            <div className="relative bg-sky-card border border-sky-accent/30 rounded-3xl p-10 overflow-hidden h-full">
              {/* Top glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-accent via-sky-accent2 to-sky-accent" />

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-sky-accent text-sky-dark rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-8">
                <Globe size={12} />
                Gratis
              </div>

              <h3 className="font-display font-black text-3xl text-white mb-3">
                Website Preview
              </h3>
              <p className="text-sky-muted text-base leading-relaxed mb-8">
                Zie jouw website live — nog voor je ook maar een cent betaalt. Wij bouwen een complete preview op maat, gratis en vrijblijvend.
              </p>

              <ul className="space-y-3 mb-10">
                {freeItems.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-sky-accent flex-shrink-0" />
                    <span className="text-white/80 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="text-sky-muted text-sm mb-8 p-4 bg-sky-accent/5 border border-sky-accent/20 rounded-2xl">
                <span className="text-sky-accent font-semibold">Hoe werkt het?</span> Je boekt een 15-minuten call, wij verzamelen info over je bedrijf, bouwen je preview en reviewen samen de resultaten.
              </div>

              <a
                href="#cta"
                className="w-full bg-sky-accent text-sky-dark px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 hover:bg-sky-accent2 transition-colors group"
              >
                Gratis Preview Inplannen
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <p className="text-center text-sky-muted text-xs mt-4">Geen kosten · Geen verplichtingen</p>
            </div>
          </motion.div>

          {/* Custom Website */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="relative group"
          >
            <div className="relative bg-sky-card border border-sky-border rounded-3xl p-10 overflow-hidden h-full hover:border-sky-blue/40 transition-colors">
              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-blue/5 blur-2xl" />

              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-sky-blue/10 border border-sky-blue/30 text-sky-blue rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-8">
                <Cpu size={12} />
                Premium
              </div>

              <h3 className="font-display font-black text-3xl text-white mb-3">
                Custom High-End Website
              </h3>
              <p className="text-sky-muted text-base leading-relaxed mb-8">
                Volledig op maat gebouwde website met de laatste technologieën — inclusief AI-powered features, SEO, en performance garantie.
              </p>

              <ul className="space-y-3 mb-10">
                {customItems.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-sky-blue flex-shrink-0" />
                    <span className="text-white/80 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="text-sky-muted text-sm mb-8 p-4 bg-sky-blue/5 border border-sky-blue/20 rounded-2xl">
                <span className="text-sky-blue font-semibold">Adviesgesprek nodig?</span> We plannen een gratis intake om je wensen te bespreken en een op-maat offerte te maken.
              </div>

              <a
                href="#cta"
                className="w-full bg-white/5 border border-sky-blue/40 text-white px-8 py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-3 hover:bg-sky-blue hover:border-sky-blue transition-all duration-300 group"
              >
                Laat Me Weten Hoe Dit Werkt
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
