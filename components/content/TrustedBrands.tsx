'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const brands = [
  { name: 'Valderama', category: 'Sports' },
  { name: 'BlueTang', category: 'Lifestyle' },
  { name: 'Schouders Eronder', category: 'Coaching' },
  { name: 'Golf Marbella', category: 'Sports' },
  { name: 'Casa Nova', category: 'Real Estate' },
  { name: 'Solis Events', category: 'Events' },
  { name: 'Daan Media', category: 'Media' },
  { name: 'Verde Collective', category: 'Agency' },
  { name: 'Marbella Luxe', category: 'Lifestyle' },
  { name: 'Peak Studio', category: 'Fitness' },
];

function BrandCard({ brand }: { brand: typeof brands[0] }) {
  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 min-w-[180px] hover:border-sky-accent/40 hover:bg-sky-accent/5 transition-all duration-300 group cursor-default">
      <div className="w-8 h-8 rounded-lg bg-sky-accent/20 flex items-center justify-center flex-shrink-0">
        <span className="text-sky-accent font-display font-black text-sm">{brand.name[0]}</span>
      </div>
      <div>
        <div className="text-white font-semibold text-sm group-hover:text-sky-accent transition-colors">{brand.name}</div>
        <div className="text-sky-muted text-xs">{brand.category}</div>
      </div>
    </div>
  );
}

export default function TrustedBrands() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      {/* Subtle separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sky-muted text-sm uppercase tracking-[0.3em] mb-2">Vertrouwd door</p>
          <h2 className="font-display font-bold text-2xl text-white">
            Ondernemers en merken die{' '}
            <span className="gradient-text">groeien</span>
          </h2>
        </motion.div>
      </div>

      {/* Marquee row 1 */}
      <div className="relative overflow-hidden mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-sky-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-sky-dark to-transparent z-10 pointer-events-none" />
        <div className="marquee-track flex gap-4 w-max">
          {[...brands, ...brands].map((brand, i) => (
            <BrandCard key={`${brand.name}-${i}`} brand={brand} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 — reversed */}
      <div className="relative overflow-hidden" style={{ direction: 'rtl' }}>
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-sky-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-sky-dark to-transparent z-10 pointer-events-none" />
        <div className="marquee-track flex gap-4 w-max" style={{ direction: 'ltr' }}>
          {[...brands.slice(4), ...brands.slice(0, 4), ...brands.slice(4), ...brands.slice(0, 4)].map((brand, i) => (
            <BrandCard key={`${brand.name}-r-${i}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
