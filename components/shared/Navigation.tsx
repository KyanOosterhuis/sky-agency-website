'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = {
  content: [
    { label: 'Services', href: '#services' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#cta' },
  ],
  web: [
    { label: 'Aanbod', href: '#offerings' },
    { label: 'Werkwijze', href: '#process' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact', href: '#cta' },
  ],
};

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isWeb = pathname === '/web';
  const links = isWeb ? navLinks.web : navLinks.content;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-dark py-3 shadow-2xl shadow-black/50'
            : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-sky-accent flex items-center justify-center">
                  <span className="text-sky-dark font-display font-black text-lg">S</span>
                </div>
                <div className="absolute inset-0 rounded-xl bg-sky-accent blur-md opacity-0 group-hover:opacity-60 transition-opacity" />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-sky-accent transition-colors">
                  SKY
                </span>
                <span className="font-display font-black text-xl tracking-tight text-sky-accent">
                  .
                </span>
              </div>
            </Link>

            {/* Division Toggle */}
            <div className="hidden md:flex items-center bg-white/5 rounded-full p-1 border border-white/10">
              <Link
                href="/"
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  !isWeb
                    ? 'bg-sky-accent text-sky-dark'
                    : 'text-sky-muted hover:text-white'
                }`}
              >
                Content
              </Link>
              <Link
                href="/web"
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isWeb
                    ? 'bg-sky-accent text-sky-dark'
                    : 'text-sky-muted hover:text-white'
                }`}
              >
                Web Dev
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sky-muted hover:text-white text-sm font-medium transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-sky-accent group-hover:w-full transition-all duration-300" />
                </a>
              ))}
              <a
                href="#cta"
                className="relative overflow-hidden bg-sky-accent text-sky-dark px-5 py-2.5 rounded-full text-sm font-bold hover:bg-sky-accent2 transition-colors duration-200 btn-shine"
              >
                Strategie Call
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 glass-dark pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {/* Division toggle mobile */}
              <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10 w-fit mx-auto">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    !isWeb ? 'bg-sky-accent text-sky-dark' : 'text-sky-muted'
                  }`}
                >
                  Content
                </Link>
                <Link
                  href="/web"
                  onClick={() => setMobileOpen(false)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    isWeb ? 'bg-sky-accent text-sky-dark' : 'text-sky-muted'
                  }`}
                >
                  Web Dev
                </Link>
              </div>

              <div className="h-px bg-white/10" />

              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-bold text-white/80 hover:text-sky-accent transition-colors flex items-center gap-3"
                >
                  {link.label}
                  <ArrowUpRight size={18} className="opacity-40" />
                </motion.a>
              ))}

              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                href="#cta"
                onClick={() => setMobileOpen(false)}
                className="mt-4 bg-sky-accent text-sky-dark px-8 py-4 rounded-full text-lg font-bold text-center"
              >
                Plan Strategie Call
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
