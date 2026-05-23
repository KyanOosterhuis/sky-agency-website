'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Zap, TrendingUp, Clock, Shield, CheckCircle2 } from 'lucide-react';

const values = [
  {
    icon: Zap,
    title: 'Creatieve Aanpak',
    description:
      'Geen templates, geen kopieer-plakwerk. Elk project krijgt een uniek creatief concept dat past bij jouw merk en doelgroep.',
    points: ['Unieke concepten', 'Merk-eigen stijl', 'Creative direction'],
    color: '#E8FF47',
  },
  {
    icon: TrendingUp,
    title: 'Resultaat Gericht',
    description:
      'Mooi is mooi, maar wij meten op resultaat. Elke campagne, elk stuk content wordt gebouwd met één doel: meetbare groei.',
    points: ['KPI-gedreven', 'A/B testing', 'Maandelijkse rapportages'],
    color: '#4A9EFF',
  },
  {
    icon: Clock,
    title: 'Snel & Agile',
    description:
      'De markt verandert razendsnel. Wij passen ons aan, testen nieuwe formats, en implementeren snel wat werkt.',
    points: ['Snelle turnaround', 'Trendsensitief', 'Flexibele aanpak'],
    color: '#B4FF4A',
  },
  {
    icon: Shield,
    title: 'Proven Track Record',
    description:
      'Meer dan 150 succesvolle projecten voor uiteenlopende merken. Onze resultaten spreken voor zichzelf.',
    points: ['150+ projecten', '4.9/5 klantscore', '0 gefaalde campagnes'],
    color: '#C084FC',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyChooseUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="why" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-sky-accent/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left — Header */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-8">
              <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Waarom Sky</span>
            </div>

            <h2 className="font-display font-black text-white mb-8 leading-tight">
              Marketing als{' '}
              <span className="gradient-text">investering</span>,
              <br />niet als kostenpost
            </h2>

            <p className="text-sky-light text-lg leading-relaxed mb-10">
              We geloven dat elke euro die je in marketing steekt dubbel en dwars terugverdiend moet worden. Dat is de standaard die we onszelf opleggen bij elk project.
            </p>

            {/* Big stats */}
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '150+', label: 'Projecten afgerond' },
                { value: '4.9', label: 'Gemiddeld klantscore' },
                { value: '3 jaar', label: 'Operationeel vanuit Marbella' },
                { value: '6 landen', label: 'Internationale klanten' },
              ].map((stat) => (
                <div key={stat.label} className="bg-sky-card border border-sky-border rounded-2xl p-5">
                  <div className="font-display font-black text-3xl text-sky-accent mb-1">{stat.value}</div>
                  <div className="text-sky-muted text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Values */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-5"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  className="group flex gap-5 bg-sky-card border border-sky-border rounded-2xl p-6 hover:border-sky-accent/30 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${value.color}15`, border: `1px solid ${value.color}30` }}
                  >
                    <Icon size={20} style={{ color: value.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-sky-muted text-sm leading-relaxed mb-3">{value.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {value.points.map((point) => (
                        <span
                          key={point}
                          className="flex items-center gap-1.5 text-xs font-medium"
                          style={{ color: value.color }}
                        >
                          <CheckCircle2 size={12} />
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
