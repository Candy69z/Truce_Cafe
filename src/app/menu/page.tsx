'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Sparkles, Filter } from 'lucide-react';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Offerings' },
    { id: 'signature', name: 'Signature Blends' },
    { id: 'coffee', name: 'Specialty Coffee' },
    { id: 'soda', name: 'Craft Sodas' },
    { id: 'products', name: 'Retail Products' },
  ];

  const menuItems = [
    {
      id: 1,
      name: 'Charcoal Latte',
      price: 5.50,
      image: '/images/menu1.jpg',
      category: 'signature',
      desc: 'Rich premium espresso infused with active bamboo charcoal and silky steamed milk.',
      badge: 'Bestseller',
    },
    {
      id: 2,
      name: 'Iced Chocolate',
      price: 5.00,
      image: '/images/menu2.jpg',
      category: 'coffee',
      desc: 'Dark chocolate cocoa blend poured over ice with a rich cap of velvet milk foam.',
      badge: 'Classic',
    },
    {
      id: 3,
      name: 'Truce Sunlight',
      price: 6.00,
      image: '/images/menu3.jpg',
      category: 'signature',
      desc: 'Cold brew specialty coffee combined with fresh citrus extracts and carbonation.',
      badge: 'Must Try',
    },
    {
      id: 4,
      name: 'Fat Boy Biscoff',
      price: 6.50,
      image: '/images/menu4.jpg',
      category: 'signature',
      desc: 'Sweet espresso latte with premium lotus biscoff paste, capped with crumbly Biscoff cookie bits.',
      badge: 'Indulgent',
    },
    {
      id: 5,
      name: 'Iced Caramel Latte',
      price: 5.50,
      image: '/images/menu5.jpg',
      category: 'coffee',
      desc: 'Double shot espresso with custom house caramel reduction and chilled fresh whole milk.',
      badge: '',
    },
    {
      id: 6,
      name: 'Mango Soda',
      price: 4.50,
      image: '/images/menu6.jpg',
      category: 'soda',
      desc: 'Sweet local mango nectar mixed with carbonated club soda and garnished with fresh mint.',
      badge: 'Refreshing',
    },
    {
      id: 7,
      name: 'Lychee Soda',
      price: 4.50,
      image: '/images/menu7.jpg',
      category: 'soda',
      desc: 'Fragrant lychee fruit syrup over cracked ice and sparkling club soda.',
      badge: '',
    },
    {
      id: 8,
      name: 'Punchy Soda',
      price: 4.50,
      image: '/images/menu8.jpg',
      category: 'soda',
      desc: 'A tropical blend of passion fruit, orange, and pineapple extracts mixed with sparkling soda.',
      badge: 'Summer Special',
    },
    {
      id: 9,
      name: 'House Blend 1 - Light Roast',
      price: 18.00,
      image: '/images/Coffee-beans.jpg',
      category: 'products',
      desc: 'Single-origin washed Arabica from Chiang Mai. Bright citrus acidity with floral notes.',
      badge: 'Whole Beans',
    },
    {
      id: 10,
      name: 'House Blend 2 - Medium Roast',
      price: 19.50,
      image: '/images/Coffee-beans.jpg',
      category: 'products',
      desc: 'Balanced blend of Thai and Ethiopian beans. Chocolate body with sweet berry finish.',
      badge: 'Whole Beans',
    },
    {
      id: 11,
      name: 'House Blend 3 - Dark Roast',
      price: 18.00,
      image: '/images/Coffee-beans.jpg',
      category: 'products',
      desc: 'Bold, low-acidity blend from local estates. Rich dark chocolate and toasted nuts profile.',
      badge: 'Whole Beans',
    },
    {
      id: 12,
      name: 'Signature Brownies',
      price: 4.00,
      image: '/images/Brownies.jpg',
      category: 'products',
      desc: 'Fudgy, dense triple-chocolate brownies baked fresh daily in our kitchen.',
      badge: 'Bakery',
    },
    {
      id: 13,
      name: 'Craft Soda Pack',
      price: 12.00,
      image: '/images/Soda.jpg',
      category: 'products',
      desc: 'A curated pack of our 3 popular craft sodas (Mango, Lychee, and Punchy).',
      badge: 'Pack',
    },
    {
      id: 14,
      name: 'Truce Premium Shirt',
      price: 24.99,
      image: '/images/Shirt.jpg',
      category: 'products',
      desc: '100% organic cotton oversized tee with minimalist Truce Coffee Bar lettering.',
      badge: 'Merchandise',
    },
  ];

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="py-16 min-h-screen">
      {/* Page Header (Light Marble Look) */}
      <div className="bg-marble-vein border-b border-wood-medium/20 py-20 text-center relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-marble-cream/80" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-4">
          <span className="text-xs tracking-[0.25em] uppercase text-amber-gold font-bold">
            Interactive Experience
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-coffee-espresso">
            Our Menu & Products
          </h1>
          <p className="text-coffee-espresso/70 max-w-xl mx-auto font-light text-sm leading-relaxed">
            From single-origin pour overs and custom signature espresso lattes to house-baked brownies and premium lifestyle merchandise.
          </p>
        </div>
      </div>

      {/* Categories Tabs Section */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex flex-wrap items-center justify-center gap-3 border-b border-wood-medium/20 pb-6">
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-coffee-espresso/70 hover:text-coffee-espresso hover:bg-wood-light/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-menu-category"
                    className="absolute inset-0 bg-coffee-espresso rounded-full z-0"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-white rounded-3xl overflow-hidden border border-wood-medium/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Precalculated aspect-ratio to prevent CLS */}
                <div className="relative aspect-square w-full bg-wood-light overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Badge */}
                  {item.badge && (
                    <span className="absolute top-4 left-4 bg-amber-gold text-coffee-espresso text-[10px] font-bold tracking-wider uppercase py-1 px-3 rounded-full flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      {item.badge}
                    </span>
                  )}
                  
                  {/* Price Overlay */}
                  <span className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm text-coffee-espresso font-serif font-bold text-sm px-4 py-1.5 rounded-full shadow-sm">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2 mb-6">
                    <h3 className="font-serif text-lg font-bold text-coffee-espresso group-hover:text-amber-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <button className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-coffee-espresso hover:text-amber-gold transition-colors">
                      Quick Order
                    </button>
                    <button 
                      className="p-2 hover:bg-wood-light/50 rounded-full transition-colors text-coffee-espresso/40 hover:text-amber-gold"
                      aria-label="Add to favorites"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State if no items */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-wood-medium/10 shadow-sm mt-12">
            <p className="text-coffee-espresso/60 font-light">No items found in this category.</p>
          </div>
        )}
      </div>

      {/* Daily announcement banner */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="bg-wood-grain border border-wood-medium/30 rounded-3xl p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-gold/5 blur-xl rounded-full" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-coffee-espresso mb-2">
            Open Daily 8:00 - 18:00
          </h2>
          <p className="text-coffee-espresso/70 font-light text-sm">
            Start your day with our coffee. Sourced ethically, crafted with care.
          </p>
        </div>
      </section>
    </div>
  );
}
