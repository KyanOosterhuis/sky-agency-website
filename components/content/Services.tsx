'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Camera, Target, Mic, Film, Star, Sparkles,
  ArrowUpRight
} from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Content & Social Media',
    tagline: 'Strategische aanwezigheid',
    description:
      'Strategische content creatie en social media management dat jouw merk consistent laat groeien. Van strategie tot uitvoering.',
    color: '#E8FF47',
    gradient: 'from-yellow-400/20 to-lime-400/5',
    items: ['Content strategie', 'Dagelijks beheer', 'Community management', 'Analytics & reporting'],
  },
  {
    icon: Target,
    title: 'Ad Campaigns',
    tagline: 'Conversie-gedreven',
    description:
      'Gerichte advertentiecampagnes op Meta, Google en TikTok die échte leads en verkopen genereren — niet alleen bereik.',
    color: '#4A9EFF',
    gradient: 'from-blue-400/20 to-blue-400/5',
    items: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Retargeting'],
  },
  {
    icon: Mic,
    title: 'Podcast Productie',
    tagline: 'Jouw stem, jouw merk',
    description:
      'Professionele podcast productie van concept tot distributie. Wij verzorgen opname, editing, mixing en publicatie.',
    color: '#B4FF4A',
    gradient: 'from-green-400/20 to-emerald-400/5',
    items: ['Concept ontwikkeling', 'Professionele opname', 'Audio editing', 'Distributie & promotie'],
  },
  {
    icon: Film,
    title: 'Cinematic Brand Video',
    tagline: 'Vertel je verhaal',
    description:
      'High-end brand videos in cinema kwaliteit die je merk emotioneel verbinden met je doelgroep. Van script tot broadcast.',
    color: '#C084FC',
    gradient: 'from-purple-400/20 to-violet-400/5',
    items: ['Script & concept', 'Professionele opname', 'Kleur grading', 'Motion graphics'],
  },
  {
    icon: Star,
    title: 'Personal Brand',
    tagline: 'Jij als merk',
    description:
      'Bouw en groei je persoonlijk merk. Wij helpen je positie te bepalen, content te creëren en je netwerk strategisch te benutten.',
    color: '#FB923C',
    gradient: 'from-orange-400/20 to-amber-400/5',
    items: ['Brand positioning', 'Content kalender', 'LinkedIn strategie', 'PR & media'],
  },
  {
    icon: Sparkles,
    title: 'Custom Producties',
    tagline: 'Jouw visie, onze executie',
    description:
      'Bespoke creatieve projecten volledig op maat. Geen standaard oplossingen — alles wordt ontworpen voor jouw specifieke doelen.',
    color: '#F472B6',
    gradient: 'from-pink-400/20 to-rose-400/5',
    items: ['Maatwerk concepten', 'Event coverage', 'Product fotografie', 'Brand activaties'],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-sky-accent/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Wat we doen</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Content die{' '}
            <span className="gradient-text">converteert</span>
          </h2>
          <p className="text-sky-light text-lg max-w-2xl mx-auto">
            Zes gespecialiseerde diensten, één missie: jouw merk laten groeien met content dat echt werkt.
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative bg-sky-card border border-sky-border rounded-3xl p-8 overflow-hidden cursor-pointer"
              >
                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${service.color}15`, border: `1px solid ${service.color}30` }}
                  >
                    <Icon size={24} style={{ color: service.color }} />
                  </div>

                  {/* Tagline */}
                  <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: service.color }}>
                    {service.tagline}
                  </p>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sky-muted text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Items */}
                  <ul className="space-y-2 mb-6">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-sky-muted">
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: service.color }} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                    style={{ color: service.color }}>
                    Meer info
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
