'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight } from 'lucide-react';

export const blogPosts = [
  {
    slug: 'best-coffee-in-krabi-specialty-guide',
    title: 'Best Coffee in Krabi: A Specialty Guide to Ao Nang Cafe Culture',
    excerpt: 'Looking for the ultimate espresso or pour-over experience? Explore the thriving scene that defines the best coffee in Krabi, featuring local estate blends and roasting secrets.',
    content: 'Ao Nang is famous for its limestone cliffs, but it is quickly becoming a hub for coffee enthusiasts. When searching for the best coffee in Krabi, the journey naturally leads to the quiet corners of Ao Nang, where artisan shops take time to craft each cup. From single-origin washed coffees to natural honey-processed beans, Krabi coffee baristas are pushing the boundaries of specialty extraction.',
    image: '/images/Press Coffee.jpg',
    category: 'Coffee Roast',
    date: 'July 1, 2026',
    author: 'Aomsin Sivasin',
  },
  {
    slug: 'why-specialty-coffee-aonang-is-booming',
    title: 'Why Specialty Coffee Aonang is Redefining Beachside Mornings',
    excerpt: 'Step away from basic commercial dark roasts. Find out why specialty coffee Aonang is gaining international acclaim through micro-lots and eco-conscious sourcing.',
    content: 'Specialty coffee Aonang is not just a trend; it is a movement. Traditionally, coastal destinations serve simple instant coffees or burnt dark roasts designed to mask lower-quality robusta beans. Today, places like Truce Coffee Bar are importing micro-lots from Chiang Mai and international origins, roasting them locally to highlight sweet notes of berry and jasmine. It is a morning revolution.',
    image: '/images/FreshBeans.jpg',
    category: 'Fresh Beans',
    date: 'June 28, 2026',
    author: 'Barista Pete',
  },
  {
    slug: 'mastering-latte-art-at-coffee-aonang',
    title: 'Mastering the Pour: Secrets to Premium Latte Art at Coffee Aonang',
    excerpt: 'Discover how we steam velvety micro-foam and execute detailed rosetta shapes that make every cup at Coffee Aonang a visual masterpiece.',
    content: 'The secret to flawless latte art lies in the texture of the micro-foam. At Coffee Aonang spots, baristas train for months to perfect the stretch-and-roll method. Steaming milk to exactly 65°C preserves its natural sweetness while creating a wet-paint texture suitable for complex patterns like tulips, rosettas, and swans. Experience these beautiful designs with every drink.',
    image: '/images/Latte Art.jpg',
    category: 'Latte Art',
    date: 'June 15, 2026',
    author: 'Aomsin Sivasin',
  },
  {
    slug: 'perfect-pour-over-brewing-techniques',
    title: 'The Perfect Pour Over: Extraction Techniques for Home Brewers',
    excerpt: 'Learn how to brew coffee at home like a pro using V60 drippers, scale ratios, and temperature control techniques.',
    content: 'Pour-over brewing allows for clean extraction that highlights the delicate, floral aromas of light roast coffees. By measuring a strict 1:16 coffee-to-water ratio, maintaining water temperature at 92°C, and executing three distinct pours (bloom, main extraction, and final draw-down), you can bring the flavor profile of Truce Coffee Bar directly into your home kitchen.',
    image: '/images/PourOver.jpg',
    category: 'Pour Over',
    date: 'June 10, 2026',
    author: 'Barista Pete',
  },
  {
    slug: 'the-art-of-espresso-roasting-profiles',
    title: 'The Chemistry of Roasting: Unlocking Single Origin Profiles',
    excerpt: 'How roasting curve adjustments can transform green beans into complex, aromatic specialty coffee.',
    content: 'Roasting is a delicate balance of science and sensory feedback. During the first crack, green beans double in size and release water vapor, developing light acidity. Continuing the roast into the caramelization phase brings out sweetness. At Truce, we profile each single-origin batch individually to ensure that we capture the optimal flavor spectrum of the harvest.',
    image: '/images/Roast.jpg',
    category: 'Coffee Roast',
    date: 'June 02, 2026',
    author: 'Roaster Mark',
  },
  {
    slug: 'matcha-origins-uji-to-ao-nang',
    title: 'From Uji to Ao Nang: Sourcing the Finest Ceremonial Matcha',
    excerpt: 'Journey into the shade-grown tea farms of Kyoto and see how we serve authentic Japanese matcha in Krabi.',
    content: 'Not all matcha is created equal. True ceremonial matcha must be shade-grown for 20 days prior to harvest to boost chlorophyll and L-theanine levels. Ground stone mill grinders yield a fine, electric-green powder that whisks into a sweet, rich umami froth. At Truce, we import our matcha directly from Kyoto to bring Japan to Krabi.',
    image: '/images/Matcha.jpg',
    category: 'Matcha',
    date: 'May 20, 2026',
    author: 'Aomsin Sivasin',
  },
];

export default function BlogPage() {
  return (
    <div className="py-16 min-h-screen">
      {/* Blog Page Header (Light Marble Look) */}
      <div className="bg-marble-vein border-b border-wood-medium/20 py-20 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-marble-cream/80" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-4">
          <span className="text-xs tracking-[0.25em] uppercase text-amber-gold font-bold">
            Coffee Culture & Local Guides
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-coffee-espresso">
            The Truce Journal
          </h1>
          <p className="text-coffee-espresso/70 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed">
            Delve into coffee brewing tutorials, local Krabi guides, roasting profiles, and the stories behind specialty coffee Ao Nang.
          </p>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group bg-white rounded-3xl overflow-hidden border border-wood-medium/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Precalculated aspect-ratio to prevent CLS */}
              <div className="relative aspect-[16/10] w-full bg-wood-light overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-coffee-espresso text-[10px] font-bold tracking-wider uppercase py-1 px-3.5 rounded-full shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-8 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-coffee-espresso/50 text-xs font-light">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-gold" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-amber-gold" />
                      {post.author}
                    </span>
                  </div>

                  <h2 className="font-serif text-lg font-bold text-coffee-espresso group-hover:text-amber-gold transition-colors duration-300 leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-wood-medium/10 mt-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-coffee-espresso hover:text-amber-gold transition-colors group-hover:translate-x-1 duration-300"
                  >
                    Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
