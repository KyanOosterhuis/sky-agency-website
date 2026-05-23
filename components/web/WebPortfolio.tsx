'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, Globe, Zap } from 'lucide-react';

const websites = [
  {
    id: 1,
    name: 'Valderama Golf',
    industry: 'Sports & Leisure',
    description: 'Premium website voor Europa's meest prestigieuze golfclub. Booking systeem, events kalender, members portal.',
    tech: ['Next.js', 'Sanity CMS', 'Vercel'],
    metric: '340% meer online boekingen',
    color: '#E8FF47',
    badge: 'Award Winner',
  },
  {
    id: 2,
    name: 'BlueTang Lifestyle',
    industry: 'Lifestyle & E-commerce',
    description: 'Full e-commerce platform met AI-powered aanbevelingen, multi-currency checkout en omnichannel integraties.',
    tech: ['Next.js', 'Shopify', 'AI recs'],
    metric: '€280K maandelijkse omzet',
    color: '#4A9EFF',
    badge: 'E-commerce',
  },
  {
    id: 3,
    name: 'Casa Nova Realty',
    industry: 'Real Estate',
    description: 'Luxe vastgoed platform met virtual tours, AI-powered property matching en Marbella MLS integratie.',
    tech: ['React', 'Three.js', 'AI match'],
    metric: '€4.2M leads via website',
    color: '#B4FF4A',
    badge: 'AI-Powered',
  },
  {
    id: 4,
    name: 'Peak Studio',
    industry: 'Fitness & Wellness',
    description: 'Booking platform, trainer profiles, live class streaming en membership portal voor premium fitness studio.',
    tech: ['Next.js', 'Stripe', 'Live stream'],
    metric: '+890 leden via website',
    color: '#C084FC',
    badge: 'Booking Platform',
  },
  {
    id: 5,
    name: 'Solis Events',
    industry: 'Events & Hospitality',
    description: 'Event management platform met ticketing, guestlist management en real-time capacity tracking.',
    tech: ['React', 'Custom API', 'PWA'],
    metric: '12K tickets via eigen platform',
    color: '#FB923C',
    badge: 'Platform',
  },
  {
    id: 6,
    name: 'Verde Collective',
    industry: 'Sustainable Fashion',
    description: 'Brand website + editorial magazine + shop in één. Storytelling-first aanpak voor duurzame mode beweging.',
    tech: ['Next.js', 'Contentful', 'WooCommerce'],
    metric: '65K maandelijkse bezoekers',
    color: '#34D399',
    badge: 'Editorial',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function WebPortfolio() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="portfolio" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-sky-blue/10 border border-sky-blue/20 rounded-full px-4 py-2 mb-6">
            <Globe size={12} className="text-sky-blue" />
            <span className="text-sky-blue text-sm font-semibold uppercase tracking-widest">Portfolio</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Websites die{' '}
            <span className="text-sky-blue" style={{ textShadow: '0 0 30px rgba(74,158,255,0.5)' }}>
              presteren
            </span>
          </h2>
          <p className="text-sky-light text-lg max-w-2xl mx-auto">
            Elke website is gebouwd met één doel: meer klanten, meer omzet, meer groei.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {websites.map((site) => (
            <motion.div
              key={site.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="group bg-sky-card border border-sky-border rounded-3xl overflow-hidden cursor-pointer hover:border-opacity-50 transition-all duration-300"
            >
              {/* Preview area */}
              <div
                className="relative h-44 overflow-hidden flex items-center justify-center p-6"
                style={{ background: `linear-gradient(135deg, ${site.color}12 0%, ${site.color}04 100%)` }}
              >
                {/* Mock browser chrome */}
                <div className="w-full max-w-xs">
                  <div className="bg-sky-darker/80 rounded-t-xl px-3 py-2 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <div className="flex-1 bg-sky-border rounded-full h-3" />
                    <Zap size={10} style={{ color: site.color }} />
                  </div>
                  <div className="bg-sky-card/60 rounded-b-xl p-3 space-y-2">
                    <div className="h-3 rounded-full" style={{ backgroundColor: `${site.color}30`, width: '70%' }} />
                    <div className="h-2 bg-sky-border/50 rounded-full w-full" />
                    <div className="h-2 bg-sky-border/50 rounded-full w-5/6" />
                    <div className="grid grid-cols-3 gap-1.5 mt-2">
                      {[...Array(3)].map((_, j) => (
                        <div key={j} className="h-8 rounded-lg" style={{ backgroundColor: `${site.color}15` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Badge */}
                <div
                  className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ backgroundColor: `${site.color}20`, color: site.color }}
                >
                  {site.badge}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-sky-dark/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-center">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3"
                      style={{ backgroundColor: site.color }}
                    >
                      <ArrowUpRight size={20} color="black" />
                    </div>
                    <p className="text-white text-sm font-semibold">Case bekijken</p>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display font-bold text-white text-lg">{site.name}</h3>
                    <p className="text-sky-muted text-xs mt-0.5">{site.industry}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-sky-muted group-hover:text-sky-accent transition-colors mt-0.5" />
                </div>

                <p className="text-sky-muted text-sm leading-relaxed mb-4">{site.description}</p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {site.tech.map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-white/5 border border-sky-border rounded-full text-xs text-sky-muted">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Result metric */}
                <div
                  className="px-4 py-2 rounded-xl text-xs font-bold text-center"
                  style={{ backgroundColor: `${site.color}10`, color: site.color, border: `1px solid ${site.color}25` }}
                >
                  {site.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
