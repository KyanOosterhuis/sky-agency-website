'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, TrendingUp, Code2, BarChart3, CheckCircle2 } from 'lucide-react';

const differentiators = [
  {
    icon: Brain,
    title: 'We Keep Up with AI',
    description:
      'Jouw team blijft voorop de golf van AI-ontwikkelingen. We bouwen websites die meegroeien met nieuwe technologieën — niet achterblijven.',
    points: [
      'AI-powered content suggesties',
      'Geoptimaliseerd voor AI-zoekopdrachten',
      'Smart personalisatie features',
      'Automatische SEO updates',
    ],
    color: '#E8FF47',
  },
  {
    icon: TrendingUp,
    title: 'Always on Top',
    description:
      'Altijd bovenaan. Niet alleen in Google, maar ook in moderne AI-zoekmachines zoals Perplexity en ChatGPT Search.',
    points: [
      'Technical SEO vanaf dag 1',
      'Core Web Vitals 90+',
      'Schema markup geïntegreerd',
      'Maandelijkse SEO rapportage',
    ],
    color: '#4A9EFF',
  },
  {
    icon: Code2,
    title: 'Custom Solutions',
    description:
      'Geen templates. Geen drag-and-drop builders. Alles wordt van scratch gebouwd voor jouw specifieke bedrijf en doelgroep.',
    points: [
      'Next.js / React development',
      'Custom UI/UX design',
      'API integraties op maat',
      'Volledig eigendom van de code',
    ],
    color: '#B4FF4A',
  },
  {
    icon: BarChart3,
    title: 'Results Driven',
    description:
      'Een mooie website is pas goed als hij ook converteert. We bouwen met conversie in mind en meten alles.',
    points: [
      'Conversie optimalisatie',
      'Analytics dashboard',
      'A/B testing mogelijkheden',
      'Lead tracking ingebouwd',
    ],
    color: '#C084FC',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyUs() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="why" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-dark via-black/30 to-sky-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-sky-blue/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-sky-blue/10 border border-sky-blue/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sky-blue text-sm font-semibold uppercase tracking-widest">Ons verschil</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Waarom Sky Web{' '}
            <span className="text-sky-blue" style={{ textShadow: '0 0 30px rgba(74,158,255,0.5)' }}>
              anders is
            </span>
          </h2>
          <p className="text-sky-light text-lg max-w-2xl mx-auto">
            Wij bouwen geen gewone websites. Wij bouwen digitale groeimotors die converteren, scoren en schalen.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="group bg-sky-card border border-sky-border rounded-3xl p-8 hover:border-opacity-50 transition-all duration-300 relative overflow-hidden"
                style={{ '--hover-color': item.color } as React.CSSProperties}
              >
                {/* Hover corner glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                  style={{ backgroundColor: `${item.color}15` }}
                />

                <div className="relative flex gap-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${item.color}15`, border: `1px solid ${item.color}30` }}
                  >
                    <Icon size={24} style={{ color: item.color }} />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl text-white mb-3">{item.title}</h3>
                    <p className="text-sky-muted text-sm leading-relaxed mb-5">{item.description}</p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {item.points.map((point) => (
                        <li key={point} className="flex items-center gap-2 text-xs text-sky-muted">
                          <CheckCircle2 size={12} style={{ color: item.color }} className="flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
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
