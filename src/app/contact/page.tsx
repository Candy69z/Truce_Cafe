'use client';

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit behavior
    setFormSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="py-16 min-h-screen">
      {/* Page Header (Light Wood Theme) */}
      <div className="bg-wood-grain border-b border-wood-medium/30 py-20 text-center relative">
        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-4">
          <span className="text-xs tracking-[0.25em] uppercase text-amber-gold font-bold">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-coffee-espresso">
            Contact Us & Directions
          </h1>
          <p className="text-coffee-espresso/70 max-w-xl mx-auto font-light text-sm md:text-base leading-relaxed">
            Find us in Ao Nang Beach, Krabi. Reach out with questions, event bookings, or simply to say hello.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info & Map Details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-wood-medium/10 shadow-sm space-y-6">
            <h2 className="font-serif text-2xl font-bold text-coffee-espresso">
              Truce Coffee Bar
            </h2>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-amber-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Address
                  </h4>
                  <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                    459/4 Moo 2, Ao Nang Beach Road,
                    <br />
                    Ao Nang, Mueang Krabi District, Krabi 81180, Thailand
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="w-5 h-5 text-amber-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Phone
                  </h4>
                  <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                    +66 (0) 75-XXX-XXX
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Mail className="w-5 h-5 text-amber-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Email
                  </h4>
                  <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                    hello@trucecoffee.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Clock className="w-5 h-5 text-amber-gold mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-serif font-bold text-coffee-espresso text-sm mb-1">
                    Hours
                  </h4>
                  <p className="text-xs text-coffee-espresso/70 leading-relaxed font-light">
                    Open Daily: 08:00 AM - 06:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://maps.google.com/?q=Truce+Coffee+Bar,+Ao+Nang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-coffee-espresso text-white hover:bg-amber-gold hover:text-coffee-espresso py-3 px-6 rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-300 shadow-sm"
              >
                Open Google Maps Navigation <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Inline structured schema reference list */}
          <div className="bg-wood-grain border border-wood-medium/20 rounded-3xl p-8 space-y-2">
            <h4 className="font-serif font-bold text-coffee-espresso text-sm">
              Local Marketing Optimization
            </h4>
            <p className="text-[11px] text-coffee-espresso/60 leading-normal font-light">
              Truce is registered as a verified Local Business and CafeOrCoffeeShop. Capturing traffic for specialty coffee Ao Nang, coffee Ao Nang, and best coffee in Krabi searches.
            </p>
          </div>
        </div>

        {/* Contact Form & Map */}
        <div className="lg:col-span-7 space-y-8">
          {/* Map */}
          <div className="rounded-3xl overflow-hidden border border-wood-medium/20 shadow-md h-[300px] w-full relative bg-wood-light">
            <iframe
              className="absolute inset-0 w-full h-full border-0"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15802.722085539519!2d98.8231468!3d8.0318377!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3051c1c2a047acaf%3A0xf20b3109e0b19bb6!2sTruce%20Coffee%20Bar%2C%20Ao%20Nang!5e0!3m2!1sth!2sth!4v1727550431838!5m2!1sth!2sth"
              allowFullScreen
              loading="lazy"
              title="Truce Coffee Bar Map Location"
            />
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-8 border border-wood-medium/10 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-coffee-espresso mb-6">
              Send a Message
            </h3>

            {formSubmitted ? (
              <div className="bg-amber-gold/10 border border-amber-gold/30 rounded-2xl p-6 text-center text-coffee-espresso space-y-2">
                <h4 className="font-serif font-bold text-lg">Thank You!</h4>
                <p className="text-xs font-light text-coffee-espresso/80">
                  Your message has been sent successfully. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase text-coffee-espresso/60 font-semibold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full bg-marble-cream border border-wood-medium/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-gold text-coffee-espresso"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase text-coffee-espresso/60 font-semibold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className="w-full bg-marble-cream border border-wood-medium/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-gold text-coffee-espresso"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase text-coffee-espresso/60 font-semibold">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +66 81 234 5678"
                    className="w-full bg-marble-cream border border-wood-medium/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-gold text-coffee-espresso"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase text-coffee-espresso/60 font-semibold">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us what you are planning, or ask a question..."
                    className="w-full bg-marble-cream border border-wood-medium/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-amber-gold text-coffee-espresso"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-coffee-espresso hover:bg-amber-gold hover:text-coffee-espresso text-white py-4 rounded-xl tracking-wider uppercase font-semibold text-xs transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                >
                  Send Message <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
