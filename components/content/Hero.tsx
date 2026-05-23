'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Play, Sparkles } from 'lucide-react';

const stats = [
  { value: '150+', label: 'Tevreden klanten' },
  { value: '3.2M+', label: 'Bereik gegenereerd' },
  { value: '98%', label: 'Klantretentie' },
];

export default function ContentHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const titleWords = ['Aandacht', 'naar', 'Actie'];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-blue/10 rounded-full blur-[100px]" />
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px]" />

        {/* Grid pattern */}
        <div className="absolute inset-0 grid-pattern opacity-30" />

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-sky-dark" />
      </motion.div>

      {/* Floating elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-sky-accent/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/30 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles size={14} className="text-sky-accent" />
          <span className="text-sky-accent text-sm font-semibold">De Creatieve Groeipartner</span>
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-4">
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            {titleWords.map((word, i) => (
              <motion.span
                key={word}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`font-display font-black text-5xl sm:text-7xl lg:text-8xl xl:text-9xl leading-none tracking-tight ${
                  word === 'Actie' ? 'text-sky-accent text-glow' : 'text-white'
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-sky-light text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light"
        >
          Resultaatgerichte marketing voor ondernemers die{' '}
          <span className="text-white font-semibold">marketing zien als investering</span>,
          niet als kostenpost.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#cta"
            className="relative overflow-hidden group bg-sky-accent text-sky-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-sky-accent2 transition-colors duration-300 btn-shine flex items-center gap-3"
          >
            <span>Plan Strategie Call</span>
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowDown size={18} />
            </motion.div>
          </a>

          <a
            href="#portfolio"
            className="group flex items-center gap-3 text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg hover:border-sky-accent hover:text-sky-accent transition-all duration-300"
          >
            <div className="relative pulse-ring w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <Play size={14} className="ml-0.5 text-white group-hover:text-sky-accent transition-colors" />
            </div>
            Bekijk ons werk
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex items-center justify-center gap-8 sm:gap-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.3 + i * 0.1 }}
              className="text-center"
            >
              <div className="font-display font-black text-2xl sm:text-3xl text-sky-accent">{stat.value}</div>
              <div className="text-sky-muted text-xs sm:text-sm mt-1">{stat.label}</div>
            </motion.div>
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
        <span className="text-sky-muted text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-sky-accent to-transparent"
        />
      </motion.div>
    </section>
  );
}
