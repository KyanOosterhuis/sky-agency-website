'use client';

import { motion, useAnimationControls } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useRef } from 'react';
import { Play, Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Daan',
    company: 'Schouders Eronder',
    role: 'Oprichter & Coach',
    quote:
      'Sky Agency heeft mijn persoonlijk merk compleet getransformeerd. Binnen 3 maanden verdrievoudigde ons bereik en kwamen er dagelijks nieuwe klanten binnen via social media. Ze denken echt mee als groeipartner.',
    result: '+320% bereik in 90 dagen',
    rating: 5,
    videoThumb: '',
    initials: 'D',
    color: '#E8FF47',
  },
  {
    id: 2,
    name: 'Jarko',
    company: 'Valderama',
    role: 'Marketing Director',
    quote:
      'De cinematic brand video die Sky Agency voor ons maakte overtrof alle verwachtingen. Kwaliteit op broadcast niveau, geleverd binnen budget en tijd. Onze campagne behaalde 1.2M views in de eerste week.',
    result: '1.2M views — week 1',
    rating: 5,
    videoThumb: '',
    initials: 'J',
    color: '#4A9EFF',
  },
  {
    id: 3,
    name: 'Richard',
    company: 'BlueTang',
    role: 'CEO',
    quote:
      'Van nul naar een bloeiend online kanaal in 6 maanden. Sky begrijpt wat content moet doen: niet alleen mooi zijn, maar converteren. Onze omzet uit social media steeg met 180%.',
    result: '+180% omzet via social',
    rating: 5,
    videoThumb: '',
    initials: 'R',
    color: '#B4FF4A',
  },
  {
    id: 4,
    name: 'Sofía',
    company: 'Casa Nova',
    role: 'Managing Director',
    quote:
      'Onze podcast heeft nu 12.000 maandelijkse luisteraars en we worden erkend als thought leaders in onze sector. Sky regelt alles — van concept tot distributie. Absolute professionals.',
    result: '12K maandelijkse luisteraars',
    rating: 5,
    videoThumb: '',
    initials: 'S',
    color: '#C084FC',
  },
  {
    id: 5,
    name: 'Marco',
    company: 'Peak Studio',
    role: 'Eigenaar',
    quote:
      'De ad campaigns van Sky genereren consistent 4x ROAS. Ze testen, optimaliseren en schalen — nooit stilstaand. Elke euro die we investeren brengt aantoonbaar rendement.',
    result: '4x ROAS consistent',
    rating: 5,
    videoThumb: '',
    initials: 'M',
    color: '#FB923C',
  },
];

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(testimonials.length - 1, idx));
    setActiveIdx(clamped);
    if (carouselRef.current) {
      const cards = carouselRef.current.querySelectorAll('[data-card]');
      cards[clamped]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section id="testimonials" ref={ref} className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-dark via-black/50 to-sky-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-6">
            <Star size={14} className="text-sky-accent fill-sky-accent" />
            <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Klant verhalen</span>
          </div>
          <h2 className="font-display font-black text-white mb-6">
            Resultaten die{' '}
            <span className="gradient-text">spreken</span>
          </h2>
          <p className="text-sky-light text-lg max-w-xl mx-auto">
            Wat onze klanten zeggen na een samenwerking met Sky Agency.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                data-card
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                onClick={() => setActiveIdx(i)}
                className={`flex-shrink-0 w-[340px] sm:w-[420px] snap-center bg-sky-card border rounded-3xl p-8 cursor-pointer transition-all duration-300 ${
                  activeIdx === i
                    ? 'border-sky-accent/40 shadow-lg shadow-sky-accent/10'
                    : 'border-sky-border hover:border-white/20'
                }`}
              >
                {/* Video thumb placeholder */}
                <div
                  className="relative w-full h-48 rounded-2xl mb-6 overflow-hidden flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${t.color}15, ${t.color}05)`, border: `1px solid ${t.color}20` }}
                >
                  {/* Avatar */}
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-display font-black"
                    style={{ backgroundColor: `${t.color}20`, color: t.color }}
                  >
                    {t.initials}
                  </div>

                  {/* Play button overlay */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setPlaying(t.id); }}
                    className="absolute inset-0 flex items-center justify-center group"
                    aria-label={`Speel testimonial van ${t.name}`}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: t.color }}
                    >
                      <Play size={18} fill="black" color="black" className="ml-1" />
                    </div>
                  </button>

                  {/* Result badge */}
                  <div
                    className="absolute bottom-3 left-3 right-3 text-center py-2 rounded-xl text-xs font-bold"
                    style={{ backgroundColor: `${t.color}20`, color: t.color, border: `1px solid ${t.color}30` }}
                  >
                    {t.result}
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, s) => (
                    <Star key={s} size={14} fill={t.color} color={t.color} />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative mb-6">
                  <Quote size={24} className="text-sky-accent/20 mb-2" />
                  <p className="text-white/80 text-sm leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-sky-border">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-sm"
                    style={{ backgroundColor: `${t.color}20`, color: t.color }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-sky-muted text-xs">{t.role} · {t.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => scrollTo(activeIdx - 1)}
              disabled={activeIdx === 0}
              className="w-10 h-10 rounded-full border border-sky-border flex items-center justify-center text-sky-muted hover:text-white hover:border-white/40 disabled:opacity-30 transition-all"
              aria-label="Vorige"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIdx ? 'w-6 h-2 bg-sky-accent' : 'w-2 h-2 bg-sky-border hover:bg-white/40'
                  }`}
                  aria-label={`Ga naar testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => scrollTo(activeIdx + 1)}
              disabled={activeIdx === testimonials.length - 1}
              className="w-10 h-10 rounded-full border border-sky-border flex items-center justify-center text-sky-muted hover:text-white hover:border-white/40 disabled:opacity-30 transition-all"
              aria-label="Volgende"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
