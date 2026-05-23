'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { ArrowUpRight, Play, Image as ImageIcon } from 'lucide-react';

const categories = ['Alles', 'Video', 'Social', 'Campaign', 'Podcast', 'Branding'];

const portfolioItems = [
  {
    id: 1,
    title: 'Valderama Brand Film',
    client: 'Valderama',
    category: 'Video',
    type: 'video',
    description: 'Cinematic 3-minuten brand film voor Europa's top golfresort.',
    result: '1.2M views organisch',
    color: '#E8FF47',
    span: 'lg:col-span-2',
  },
  {
    id: 2,
    title: 'BlueTang Social Launch',
    client: 'BlueTang',
    category: 'Social',
    type: 'social',
    description: 'Full social media lancering voor BlueTang lifestyle merk.',
    result: '+45K volgers in 6 weken',
    color: '#4A9EFF',
    span: '',
  },
  {
    id: 3,
    title: 'Schouders Eronder Podcast',
    client: 'Schouders Eronder',
    category: 'Podcast',
    type: 'podcast',
    description: 'Wekelijkse podcast over mentale veerkracht voor ondernemers.',
    result: '#3 Business NL',
    color: '#B4FF4A',
    span: '',
  },
  {
    id: 4,
    title: 'Casa Nova Ad Campaign',
    client: 'Casa Nova',
    category: 'Campaign',
    type: 'campaign',
    description: 'Multi-platform advertentiecampagne voor luxe vastgoed Marbella.',
    result: '€2.4M leads gegenereerd',
    color: '#C084FC',
    span: '',
  },
  {
    id: 5,
    title: 'Peak Studio Rebrand',
    client: 'Peak Studio',
    category: 'Branding',
    type: 'branding',
    description: 'Complete personal brand build voor fitness coach Marco.',
    result: '180% omzetgroei',
    color: '#FB923C',
    span: '',
  },
  {
    id: 6,
    title: 'Verde Collective Docs',
    client: 'Verde Collective',
    category: 'Video',
    type: 'video',
    description: 'Mini-documentaire serie over duurzame mode beweging.',
    result: '3-delige serie, 800K views',
    color: '#F472B6',
    span: 'lg:col-span-2',
  },
  {
    id: 7,
    title: 'Golf Marbella Season Film',
    client: 'Golf Marbella',
    category: 'Video',
    type: 'video',
    description: 'Seizoensfilm voor het meest prestigieuze golfclub aan de Costa del Sol.',
    result: 'Award: Best Sports Film',
    color: '#34D399',
    span: '',
  },
  {
    id: 8,
    title: 'Solis Events Coverage',
    client: 'Solis Events',
    category: 'Campaign',
    type: 'campaign',
    description: 'Live event coverage + social amplificatie voor 5-sterren events.',
    result: '2M+ event reach',
    color: '#FBBF24',
    span: '',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Portfolio() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });
  const [activeFilter, setActiveFilter] = useState('Alles');

  const filtered = activeFilter === 'Alles'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" ref={ref} className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-accent/10 border border-sky-accent/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sky-accent text-sm font-semibold uppercase tracking-widest">Ons werk</span>
            </div>
            <h2 className="font-display font-black text-white">
              Cases die{' '}
              <span className="gradient-text">resultaat</span>
              <br />laten zien
            </h2>
          </div>
          <a href="#cta" className="flex items-center gap-2 text-sky-accent text-sm font-semibold hover:gap-3 transition-all">
            Bekijk alles <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-sky-accent text-sky-dark'
                  : 'bg-white/5 border border-sky-border text-sky-muted hover:text-white hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              layout
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${item.span}`}
            >
              {/* Visual placeholder */}
              <div
                className="relative w-full aspect-video flex items-center justify-center overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}05 100%)`, border: `1px solid ${item.color}20` }}
              >
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 text-4xl font-display font-black opacity-10" style={{ color: item.color }}>
                  {item.client[0]}
                </div>
                <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full opacity-10" style={{ backgroundColor: item.color }} />

                {/* Type icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  {item.type === 'video' || item.type === 'podcast'
                    ? <Play size={24} style={{ color: item.color }} className="ml-1" />
                    : <ImageIcon size={24} style={{ color: item.color }} />
                  }
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-sky-dark/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 p-6">
                  <p className="text-white/80 text-sm text-center mb-4">{item.description}</p>
                  <div
                    className="px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2"
                    style={{ backgroundColor: `${item.color}20`, color: item.color, border: `1px solid ${item.color}40` }}
                  >
                    {item.result}
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-white text-sm font-semibold">
                    Case bekijken <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>

              {/* Info bar */}
              <div className="p-5 bg-sky-card border-t border-sky-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-sky-muted text-xs">{item.client}</p>
                  </div>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    {item.category}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
