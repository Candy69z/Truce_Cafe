import React from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // JSON-LD structured data for Local SEO
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    'name': 'Truce Coffee Bar',
    'image': 'https://truce-coffee-aonang.vercel.app/images/Logo.jpg', // Placeholder domain
    '@id': 'https://truce-coffee-aonang.vercel.app/#cafe',
    'url': 'https://truce-coffee-aonang.vercel.app',
    'telephone': '+66-XX-XXX-XXXX',
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '459/4 Moo 2, Ao Nang',
      'addressLocality': 'Ao Nang, Krabi',
      'postalCode': '81180',
      'addressCountry': 'TH',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '8.0318377',
      'longitude': '98.8231468',
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      'opens': '08:00',
      'closes': '18:00',
    },
    'menu': 'https://truce-coffee-aonang.vercel.app/menu',
    'sameAs': [
      'https://www.instagram.com',
      'https://www.facebook.com',
    ],
  };

  return (
    <footer className="relative bg-coffee-espresso text-marble-cream border-t-4 border-wood-medium/40 pt-16 pb-8 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-amber-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        {/* Brand info */}
        <div className="md:col-span-2">
          <Link href="/" className="font-serif text-3xl tracking-widest font-bold text-marble-white">
            TRUCE
          </Link>
          <p className="mt-4 text-marble-cream/70 max-w-sm text-sm leading-relaxed font-light">
            Take a pause from the trouble of the world. Indulge in premium, hand-roasted specialty coffee sourced from the finest highland estates and served in the heart of Ao Nang, Krabi.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-marble-cream/20 flex items-center justify-center text-marble-cream/70 hover:text-amber-gold hover:border-amber-gold hover:scale-105 transition-all duration-300"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-marble-cream/20 flex items-center justify-center text-marble-cream/70 hover:text-amber-gold hover:border-amber-gold hover:scale-105 transition-all duration-300"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0 -5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a
              href="https://line.me"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-marble-cream/20 flex items-center justify-center text-marble-cream/70 hover:text-amber-gold hover:border-amber-gold hover:scale-105 transition-all duration-300"
              aria-label="Line"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-marble-cream/20 flex items-center justify-center text-marble-cream/70 hover:text-amber-gold hover:border-amber-gold hover:scale-105 transition-all duration-300"
              aria-label="Twitter"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-lg font-semibold tracking-wider text-marble-white mb-6">
            Sitemap
          </h4>
          <ul className="space-y-3 text-sm font-light text-marble-cream/70">
            <li>
              <Link href="/" className="hover:text-amber-gold transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-amber-gold transition-colors duration-200">
                Our Menu
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-amber-gold transition-colors duration-200">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-amber-gold transition-colors duration-200">
                Blogs & Coffee Culture
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-amber-gold transition-colors duration-200">
                Contact & Maps
              </Link>
            </li>
          </ul>
        </div>

        {/* Hours / Info */}
        <div>
          <h4 className="font-serif text-lg font-semibold tracking-wider text-marble-white mb-6">
            Cafe Info
          </h4>
          <ul className="space-y-4 text-sm font-light text-marble-cream/70">
            <li>
              <span className="block font-medium text-marble-white">Hours:</span>
              Open Daily 08:00 - 18:00
            </li>
            <li>
              <span className="block font-medium text-marble-white">Location:</span>
              Ao Nang Beach, Krabi, Thailand
            </li>
            <li>
              <span className="block font-medium text-marble-white">Phone:</span>
              +66 (0) 75-XXX-XXX
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-marble-cream/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-marble-cream/50">
        <p>© {currentYear} Truce Coffee Bar. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed for specialty coffee enthusiasts in Ao Nang.
        </p>
      </div>

      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </footer>
  );
}
