'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Coffee, ArrowRight, Star, Heart, ShieldCheck, MapPin } from 'lucide-react';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
  };

  const signatureDrinks = [
    {
      id: 'menu1',
      name: 'Charcoal Latte',
      image: '/images/menu1.jpg',
      desc: 'Rich espresso combined with food-grade activated charcoal and velvety steamed milk.',
      price: '$5.50',
    },
    {
      id: 'menu2',
      name: 'Iced Chocolate',
      image: '/images/menu2.jpg',
      desc: 'Premium double-roasted cocoa blend poured over ice with a dense layer of cold milk foam.',
      price: '$5.00',
    },
    {
      id: 'menu3',
      name: 'Truce Sunlight',
      image: '/images/menu3.jpg',
      desc: 'A refreshing citrus infusion mixed with our signature cold brew coffee, perfect for Ao Nang afternoons.',
      price: '$6.00',
    },
    {
      id: 'menu4',
      name: 'Fat Boy Biscoff',
      image: '/images/menu4.jpg',
      desc: 'Espresso latte blended with lotus biscoff spread and topped with crushed caramel cookies.',
      price: '$6.50',
    },
  ];

  const services = [
    {
      title: 'Specialty Coffee',
      desc: 'Single-origin highland beans roasted in-house to bring out their unique, intricate flavor profiles.',
      image: '/images/Latte Art.jpg',
      icon: Coffee,
    },
    {
      title: 'Tea & Matcha Infusions',
      desc: 'Premium organic Uji matcha and artisanal herbal teas sourced directly from verified local growers.',
      image: '/images/Matcha.jpg',
      icon: Heart,
    },
    {
      title: 'French Bakery & Croissants',
      desc: 'Flaky, buttery pastries baked fresh every morning by our expert local pastry chefs.',
      image: '/images/croissant.jpg',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center text-white px-6">
        {/* Parallax Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/bg01.png"
            alt="Truce Cafe background"
            fill
            priority
            quality={90}
            className="object-cover brightness-50"
          />
          {/* Subtle marble vein texture overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-coffee-espresso via-transparent to-black/45 opacity-70" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="relative z-10 max-w-4xl text-center mx-auto"
        >
          <motion.span
            variants={itemVariants}
            className="inline-block text-sm md:text-base tracking-[0.25em] uppercase text-amber-gold font-semibold mb-4"
          >
            Specialty Coffee Ao Nang, Krabi
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl md:text-8xl font-bold tracking-wider leading-tight mb-6"
          >
            Truce Café
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="font-light text-lg md:text-2xl tracking-widest text-marble-cream/90 mb-8 max-w-2xl mx-auto"
          >
            Let&apos;s take a pause from any{' '}
            <span className="text-amber-gold font-semibold underline decoration-wavy underline-offset-4">
              Trouble
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-marble-cream/75 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto font-light"
          >
            Welcome to Ao Nang&apos;s sanctuary for coffee connoisseurs. We invite you to pause, breathe, and savor a beautifully handcrafted cup of specialty coffee.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="w-full sm:w-auto bg-amber-gold hover:bg-amber-gold/90 text-coffee-espresso font-semibold tracking-wider uppercase text-xs py-4 px-8 rounded-full transition-all duration-300 shadow-lg shadow-amber-gold/20 flex items-center justify-center gap-2"
            >
              Explore Menu <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold tracking-wider uppercase text-xs py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
            >
              Get Directions <MapPin className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator micro-animation */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[10px] tracking-[0.3em] uppercase text-marble-cream font-light">
            Scroll to explore
          </span>
          <div className="w-[1.5px] h-10 bg-gradient-to-b from-amber-gold to-transparent animate-pulse" />
        </div>
      </section>

      {/* 2. Brand Introduction Section (Light Wood Theme) */}
      <section className="py-24 bg-wood-grain border-y border-wood-medium/30 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs tracking-[0.2em] uppercase text-amber-gold font-semibold block">
              Our Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-espresso leading-tight">
              A Haven from the Daily Rush
            </h2>
            <p className="text-coffee-espresso/80 leading-relaxed font-light">
              Truce was born out of a desire to create a sanctuary where people can step away from their busy lives, take a deep breath, and connect over exceptional coffee. Nestled in Ao Nang, Krabi, our coffee shop blends an elegant design with a warm, welcoming vibe.
            </p>
            <p className="text-coffee-espresso/80 leading-relaxed font-light">
              Our coffee beans are carefully sourced from ethical highland farms in Northern Thailand and premium micro-lots globally. Roasted with precision, each cup tells the story of the farm and the skilled hands that prepared it.
            </p>
            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-amber-gold hover:text-coffee-espresso transition-colors duration-300 group"
              >
                Discover Our Sourcing Journey{' '}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Editorial Image Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/AboutUs.jpg"
                alt="Truce Cafe cozy seating"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Ambient gold glow badge */}
            <div className="absolute -bottom-6 -left-6 bg-coffee-espresso text-marble-cream p-6 rounded-2xl shadow-xl max-w-[200px] border border-wood-medium/20">
              <span className="block font-serif text-3xl font-bold text-amber-gold mb-1">100%</span>
              <p className="text-xs font-light text-marble-cream/80 leading-normal">
                Traceable Specialty Grade Arabica Beans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Signature Drinks (Light Marble Theme) */}
      <section className="py-24 bg-marble-vein relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs tracking-[0.2em] uppercase text-amber-gold font-semibold block">
              Crafted with Passion
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-espresso">
              Signature Creations
            </h2>
            <div className="h-[2px] w-16 bg-amber-gold mx-auto" />
            <p className="text-coffee-espresso/70 text-sm md:text-base font-light">
              Carefully curated signature espresso and cold beverages designed to intrigue your senses and delight your palate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {signatureDrinks.map((drink) => (
              <div
                key={drink.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl border border-wood-medium/10 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Precalculated aspect-ratio to prevent CLS */}
                <div className="relative aspect-square w-full bg-wood-light overflow-hidden">
                  <Image
                    src={drink.image}
                    alt={drink.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-coffee-espresso font-serif font-bold text-sm px-4 py-1.5 rounded-full shadow-sm">
                    {drink.price}
                  </span>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-2 mb-6">
                    <h3 className="font-serif text-xl font-bold text-coffee-espresso group-hover:text-amber-gold transition-colors duration-300">
                      {drink.name}
                    </h3>
                    <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                      {drink.desc}
                    </p>
                  </div>
                  <Link
                    href="/menu"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-coffee-espresso hover:text-amber-gold transition-colors"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Overview (Earthy Accents) */}
      <section className="py-24 bg-coffee-cream border-t border-wood-medium/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs tracking-[0.2em] uppercase text-amber-gold font-semibold block">
              What We Do
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-espresso">
              The Truce Experience
            </h2>
            <p className="text-coffee-espresso/70 font-light text-sm">
              We focus on delivering high-end culinary and beverage experiences in a beautiful setting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-3xl overflow-hidden border border-wood-medium/10 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                {/* Precalculated aspect-ratio to prevent CLS */}
                <div className="relative aspect-[16/10] w-full bg-wood-light overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  {/* Glassmorphism Icon overlay */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-sm text-amber-gold">
                    <service.icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-serif text-xl font-bold text-coffee-espresso mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-coffee-espresso/75 leading-relaxed font-light">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ambient Call to Action Banner (Light Wood Theme) */}
      <section className="py-20 bg-wood-grain border-y border-wood-medium/30 relative text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs tracking-[0.25em] uppercase text-amber-gold font-bold">
            Visit Our Cafe
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-coffee-espresso">
            Open Daily | 8:00 - 18:00
          </h2>
          <p className="text-coffee-espresso/80 font-light max-w-xl mx-auto leading-relaxed">
            Located just minutes from the pristine shorelines of Ao Nang Beach. Come in, find a cozy corner, and start your day with our signature brew.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto bg-coffee-espresso text-white hover:bg-amber-gold hover:text-coffee-espresso font-semibold tracking-wider uppercase text-xs py-4 px-8 rounded-full transition-all duration-300 shadow-md flex items-center justify-center gap-2"
            >
              View Location Map <MapPin className="w-4 h-4" />
            </Link>
            <Link
              href="/menu"
              className="w-full sm:w-auto border border-coffee-espresso/30 hover:border-coffee-espresso hover:bg-coffee-espresso/5 text-coffee-espresso font-semibold tracking-wider uppercase text-xs py-4 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
            >
              See Beverage Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
