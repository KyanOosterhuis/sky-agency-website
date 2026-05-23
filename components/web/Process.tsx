'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Info, Hammer, Eye, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Calendar,
    title: 'Boek 15 Min Call',
    description: 'Plan een vrijblijvende 15-minuten call in via onze Calendly. Geen voorbereiding nodig — gewoon inplannen.',
    color: '#E8FF47',
    detail: 'Gratis · Vrijblijvend',
  },
  {
    number: '02',
    icon: Info,
    title: 'We Verzamelen Je Info',
    description: 'Na de call sturen we een kort formulier. We willen je merk, doelgroep, en stijl begrijpen.',
    color: '#4A9EFF',
    detail: '24-48 uur',
  },
  {
    number: '03',
    icon: Hammer,
    title: 'We Bouwen Je Preview',
    description: 'Ons team gaat aan de slag. We bouwen een volledige website preview op maat voor jouw bedrijf.',
    color: '#B4FF4A',
    detail: '3-5 werkdagen',
  },
  {
    number: '04',
    icon: Eye,
    title: 'Review Samen',
    description: 'We plannen een tweede call in om de preview live te bekijken. Je ziet je website voor het eerst in actie.',
    color: '#C084FC',
    detail: '30 min call',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Jij Beslist',
    description: 'Bevalt het? Dan bespreken we het vervolgtraject. Bevalt het niet? Geen probleem — geen kosten, geen verplichting.',
    color: '#FB923C',
    detail: 'Jouw keuze',
  },
];

export default function Process() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="process" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Het Proces</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Van call naar{' '}
            <span className="gradient-text">live website</span>
          </h2>
          <p className="text-sky-light text-lg max-w-xl mx-auto">
            Vijf stappen van nul naar een website die jou klanten oplevert.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-px bg-gradient-to-b from-sky-accent/20 via-sky-border to-transparent -translate-x-1/2 pointer-events-none" />

          <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-1">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: i * 0.12 }}
                  className={`lg:grid lg:grid-cols-2 lg:gap-16 items-center ${!isLeft ? 'lg:direction-rtl' : ''}`}
                >
                  {/* Content side */}
                  <div className={`${!isLeft ? 'lg:col-start-2 lg:row-start-1' : ''}`}>
                    <div className="flex items-start gap-5 bg-sky-card border border-sky-border rounded-3xl p-7 hover:border-opacity-50 transition-all duration-300 group"
                      style={{ '--border-color': step.color } as React.CSSProperties}
                    >
                      {/* Number */}
                      <div className="flex-shrink-0">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center font-display font-black text-lg"
                          style={{ backgroundColor: `${step.color}15`, color: step.color, border: `1px solid ${step.color}30` }}
                        >
                          <Icon size={20} />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-xs font-black uppercase tracking-widest" style={{ color: step.color }}>
                            Stap {step.number}
                          </span>
                          <span className="text-xs text-sky-muted border border-sky-border rounded-full px-2 py-0.5">
                            {step.detail}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-xl text-white mb-2">{step.title}</h3>
                        <p className="text-sky-muted text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Spacer for timeline */}
                  <div className={`hidden lg:block ${!isLeft ? 'lg:col-start-1 lg:row-start-1' : ''}`} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA below process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-16"
        >
          <a
            href="#cta"
            className="inline-flex items-center gap-3 bg-sky-accent text-sky-dark px-10 py-5 rounded-full font-bold text-lg hover:bg-sky-accent2 transition-colors shadow-2xl shadow-sky-accent/25"
          >
            <Calendar size={20} />
            Start Nu — Het Is Gratis
          </a>
        </motion.div>
      </div>
    </section>
  );
}
