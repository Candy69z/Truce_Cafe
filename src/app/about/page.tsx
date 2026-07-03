'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Leaf, Award, MapPin, Coffee } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { label: 'Highland Farms Partnered', value: '12+' },
    { label: 'Cupping Score Minimum', value: '84+' },
    { label: 'Daily Happy Patrons', value: '250+' },
    { label: 'Years Sourcing in Krabi', value: '4+' },
  ];

  return (
    <div className="py-16 min-h-screen">
      {/* Editorial Header (Light Wood Theme) */}
      <div className="bg-wood-grain border-b border-wood-medium/30 py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-4">
          <span className="text-xs tracking-[0.25em] uppercase text-amber-gold font-bold">
            The Story of Truce
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-coffee-espresso">
            Crafting Peace, One Cup at a Time
          </h1>
          <p className="text-coffee-espresso/80 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed">
            Nestled in Ao Nang Beach, Truce Café is more than a coffee shop. It is a commitment to quality, a passion for roast profiles, and a sanctuary from the noise.
          </p>
        </div>
      </div>

      {/* Sourcing and Philosophy (Light Marble Theme) */}
      <section className="py-20 bg-marble-vein relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <span className="text-xs tracking-[0.2em] uppercase text-amber-gold font-semibold block">
              Ethical Sourcing
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-espresso">
              From Soil to Sip: The Origin Journey
            </h2>
            <p className="text-coffee-espresso/80 leading-relaxed font-light text-sm">
              We source our beans from small-scale growers in the Chiang Mai and Chiang Rai highlands. Here, the altitude, fertile soil, and shade-growing practices yield dense, flavorful beans that capture the terroir of Northern Thailand.
            </p>
            <p className="text-coffee-espresso/80 leading-relaxed font-light text-sm">
              By working directly with farm collectives, we ensure fair compensation, support sustainable farming methods, and guarantee the traceability of every bean that enters our roaster.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="flex gap-4 items-start">
                <div className="bg-white border border-wood-medium/20 p-3 rounded-2xl text-amber-gold shadow-sm">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Organic Practices
                  </h4>
                  <p className="text-xs text-coffee-espresso/60 leading-normal font-light">
                    Grown naturally under shade trees to support native biodiversity.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white border border-wood-medium/20 p-3 rounded-2xl text-amber-gold shadow-sm">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Micro-Lot Selections
                  </h4>
                  <p className="text-xs text-coffee-espresso/60 leading-normal font-light">
                    Hand-harvested, selectively sorted, and small-batch processed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="/images/FreshBeans.jpg"
                alt="Green coffee beans sorting"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Vibe and Roasting Space */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 lg:order-2 space-y-6">
            <span className="text-xs tracking-[0.2em] uppercase text-amber-gold font-semibold block">
              Roasting Philosophy
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-coffee-espresso">
              Precision Roasted In-House
            </h2>
            <p className="text-coffee-espresso/80 leading-relaxed font-light text-sm">
              We roast our house blends and single-origin options in small quantities. This allows us to adjust temperature curves dynamically, unlocking subtle notes of jasmine, stone fruit, and dark cocoa depending on the bean origin.
            </p>
            <p className="text-coffee-espresso/80 leading-relaxed font-light text-sm">
              Our coffee bar setup features a customized La Marzocco espresso machine, paired with precision grinders, ensuring that the work of the farmers is fully honored in every extraction.
            </p>
            
            <div className="flex gap-4 items-start pt-4">
              <div className="bg-wood-light p-3 rounded-2xl text-amber-gold shadow-sm">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                  Taste the Difference
                </h4>
                <p className="text-xs text-coffee-espresso/60 leading-normal font-light">
                  Ask our baristas for seasonal origins. We serve pour overs, cold brew infusions, and custom creations.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:order-1">
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="/images/Roast.jpg"
                alt="Roasting coffee beans"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section (Light Wood Theme) */}
      <section className="py-16 bg-wood-grain border-y border-wood-medium/30 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <span className="block font-serif text-3xl md:text-5xl font-bold text-coffee-espresso">
                {stat.value}
              </span>
              <p className="text-[10px] md:text-xs tracking-wider uppercase text-coffee-espresso/60 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
