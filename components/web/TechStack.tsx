'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const techItems = [
  { name: 'Next.js', category: 'Framework', color: '#FFFFFF' },
  { name: 'React', category: 'UI Library', color: '#61DAFB' },
  { name: 'TypeScript', category: 'Language', color: '#3178C6' },
  { name: 'Tailwind CSS', category: 'Styling', color: '#38BDF8' },
  { name: 'Framer Motion', category: 'Animation', color: '#E8FF47' },
  { name: 'Vercel', category: 'Hosting', color: '#FFFFFF' },
  { name: 'Sanity CMS', category: 'Content', color: '#F03E2F' },
  { name: 'Shopify', category: 'E-commerce', color: '#96BF48' },
  { name: 'Stripe', category: 'Payments', color: '#635BFF' },
  { name: 'OpenAI API', category: 'AI Features', color: '#10A37F' },
  { name: 'Cloudflare', category: 'CDN & Security', color: '#F6821F' },
  { name: 'PostHog', category: 'Analytics', color: '#F54E00' },
];

export default function TechStack() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-20 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sky-muted text-sm uppercase tracking-[0.3em] mb-2">Gebouwd met</p>
          <h3 className="font-display font-bold text-2xl text-white">
            Laatste{' '}
            <span className="gradient-text">technologieën</span>
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {techItems.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center gap-2 bg-sky-card border border-sky-border rounded-2xl p-4 cursor-default hover:border-white/20 transition-all duration-200"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-sm"
                style={{ backgroundColor: `${tech.color}15`, color: tech.color }}
              >
                {tech.name.slice(0, 2)}
              </div>
              <div className="text-center">
                <div className="text-white text-xs font-semibold">{tech.name}</div>
                <div className="text-sky-muted text-xs">{tech.category}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-sky-muted text-sm mt-8"
        >
          Altijd up-to-date met de nieuwste versies en best practices.
        </motion.p>
      </div>
    </section>
  );
}
