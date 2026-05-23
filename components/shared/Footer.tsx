'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Instagram, Linkedin, Youtube, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com/wearesky.agency' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/company/wearesky-agency' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com/@wearesky' },
];

const quickLinks = [
  { label: 'Content Division', href: '/' },
  { label: 'Web Development', href: '/web' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Strategie Call', href: '#cta' },
];

const services = [
  'Content & Social Media',
  'Ad Campaigns',
  'Podcast Productie',
  'Cinematic Brand Video',
  'Personal Branding',
  'Custom Websites',
];

export default function Footer() {
  return (
    <footer className="relative bg-sky-darker border-t border-sky-border overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-sky-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <div className="w-12 h-12 rounded-xl bg-sky-accent flex items-center justify-center">
                <span className="text-sky-dark font-display font-black text-xl">S</span>
              </div>
              <span className="font-display font-black text-2xl">SKY<span className="text-sky-accent">.</span></span>
            </Link>
            <p className="text-sky-muted text-sm leading-relaxed mb-6">
              De creatieve groeipartner voor ambitieuze ondernemers. Aandacht naar Actie — resultaatgerichte marketing vanuit Marbella.
            </p>
            <div className="flex items-center gap-2 text-sky-muted text-sm mb-3">
              <MapPin size={14} className="text-sky-accent" />
              <span>Marbella, España</span>
            </div>
            <div className="flex items-center gap-2 text-sky-muted text-sm">
              <Mail size={14} className="text-sky-accent" />
              <a href="mailto:hello@wearesky.agency" className="hover:text-sky-accent transition-colors">
                hello@wearesky.agency
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 text-sm uppercase tracking-widest">Navigatie</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sky-muted hover:text-sky-accent text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-accent/30 group-hover:bg-sky-accent transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sky-muted text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-border" />
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + Social */}
          <div>
            <h4 className="font-display font-bold text-white mb-6 text-sm uppercase tracking-widest">Nieuwsbrief</h4>
            <p className="text-sky-muted text-sm mb-4">
              Marketing tips, trends en exclusieve inzichten — direct in je inbox.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="jouw@email.nl"
                className="w-full bg-white/5 border border-sky-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-sky-muted focus:outline-none focus:border-sky-accent transition-colors"
              />
              <button
                type="submit"
                className="w-full bg-sky-accent text-sky-dark px-4 py-3 rounded-xl text-sm font-bold hover:bg-sky-accent2 transition-colors flex items-center justify-center gap-2"
              >
                Aanmelden <ArrowUpRight size={14} />
              </button>
            </form>

            <div className="mt-8">
              <h4 className="font-display font-bold text-white mb-4 text-sm uppercase tracking-widest">Volg ons</h4>
              <div className="flex items-center gap-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-sky-border flex items-center justify-center text-sky-muted hover:text-sky-accent hover:border-sky-accent/50 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-sky-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sky-muted text-sm">
            © 2025 Sky Agency. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sky-muted hover:text-white text-xs transition-colors">Privacybeleid</a>
            <a href="#" className="text-sky-muted hover:text-white text-xs transition-colors">Algemene Voorwaarden</a>
            <a href="https://hello.wearesky.agency" target="_blank" rel="noopener noreferrer"
              className="text-sky-muted hover:text-sky-accent text-xs transition-colors flex items-center gap-1">
              hello.wearesky.agency <ArrowUpRight size={10} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
