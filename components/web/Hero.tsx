'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Globe, Sparkles, Monitor, Zap } from 'lucide-react';

const floatingCards = [
  { icon: Globe, label: 'Live in 7 dagen', color: '#E8FF47', x: -20, y: -40 },
  { icon: Zap, label: 'SEO Geoptimaliseerd', color: '#4A9EFF', x: 20, y: 60 },
  { icon: Monitor, label: 'Mobile First', color: '#B4FF4A', x: -40, y: 120 },
];

export default function WebHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-sky-blue/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-sky-accent/8 rounded-full blur-[140px]" />
        <div className="absolute top-2/3 left-2/3 w-64 h-64 bg-purple-600/8 rounded-full blur-[80px]" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-sky-dark" />
      </motion.div>

      {/* Floating feature cards */}
      <div className="absolute right-8 lg:right-24 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 pointer-events-none">
        {floatingCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.2, duration: 0.7 }}
              style={{ x: card.x, y: card.y }}
              className="float-anim bg-sky-card border border-sky-border rounded-2xl px-5 py-3 flex items-center gap-3 shadow-xl"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${card.color}20` }}>
                <Icon size={16} style={{ color: card.color }} />
              </div>
              <span className="text-sm font-semibold text-white">{card.label}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 bg-sky-blue/10 border border-sky-blue/30 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles size={14} className="text-sky-blue" />
          <span className="text-sky-blue text-sm font-semibold">Web Development Division</span>
        </motion.div>

        {/* Main headline */}
        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight text-white mb-4"
          >
            Gratis Website
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <span className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-none tracking-tight text-sky-accent text-glow">
              Laten Zien?
            </span>
          </motion.div>
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="text-sky-light text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light"
        >
          We geven je een{' '}
          <span className="text-white font-semibold">volledig gratis inzicht</span>{' '}
          in wat mogelijk is voor jouw website — geheel vrijblijvend, in 15 minuten.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#cta"
            className="relative overflow-hidden group bg-sky-accent text-sky-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-accent2 transition-colors duration-300 btn-shine flex items-center gap-3 shadow-2xl shadow-sky-accent/25"
          >
            <Globe size={20} />
            Gratis Website Preview Boeken
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={18} />
            </motion.div>
          </a>

          <a
            href="#offerings"
            className="flex items-center gap-3 text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg hover:border-sky-blue hover:text-sky-blue transition-all duration-300"
          >
            Custom Websites
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="flex flex-wrap items-center justify-center gap-8"
        >
          {[
            { value: '60+', label: 'Websites gebouwd' },
            { value: '7 dagen', label: 'Gemiddelde levering' },
            { value: '100%', label: 'Vrijblijvend' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-black text-2xl sm:text-3xl text-sky-accent">{stat.value}</div>
              <div className="text-sky-muted text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-sky-muted text-xs uppercase tracking-widest">Ontdek meer</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-sky-accent to-transparent"
        />
      </motion.div>
    </section>
  );
}
