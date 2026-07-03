'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingBag, Search, Compass, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const pathname = usePathname();

  // Handle scroll detection for glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsOpen(false);
    setShowSearch(false);
    setShowCart(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const cartItems = [
    { id: 1, name: 'Charcoal Latte Blend', price: 14.99, image: '/images/Coffee-Blend.png' },
    { id: 2, name: 'House Blend Roast - Medium', price: 19.99, image: '/images/Coffee-Blend.png' },
    { id: 3, name: 'Truce Mug (Signature)', price: 12.49, image: '/images/Coffee-Blend.png' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-marble-cream/90 backdrop-blur-md border-wood-medium/30 py-3 shadow-sm'
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-12 h-12 overflow-hidden rounded-full border border-wood-medium shadow-inner">
              <Image
                src="/images/Logo.jpg"
                alt="Truce Logo"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="font-serif text-2xl tracking-wider text-coffee-espresso font-bold group-hover:text-amber-gold transition-colors duration-300">
              TRUCE
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative text-sm tracking-widest uppercase font-medium text-coffee-espresso/80 hover:text-coffee-espresso transition-colors duration-300 py-1"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 bottom-0 w-full h-[2px] bg-amber-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-4 text-coffee-espresso">
            <button
              onClick={() => {
                setShowSearch(!showSearch);
                setShowCart(false);
              }}
              className="p-2 hover:text-amber-gold transition-colors duration-300 relative"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setShowCart(!showCart);
                setShowSearch(false);
              }}
              className="p-2 hover:text-amber-gold transition-colors duration-300 relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-gold text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                3
              </span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:text-amber-gold transition-colors duration-300"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Search Panel */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-[70px] left-0 right-0 z-40 bg-marble-cream border-b border-wood-medium/30 p-6 shadow-lg flex justify-center"
            >
              <div className="w-full max-w-2xl relative flex items-center">
                <input
                  type="text"
                  placeholder="Search coffee blends, signature drinks, blogs..."
                  className="w-full bg-white border border-wood-medium/40 rounded-full py-3 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-amber-gold/50 text-coffee-espresso placeholder-coffee-espresso/40"
                  autoFocus
                />
                <button className="absolute right-4 text-coffee-espresso/60 hover:text-amber-gold transition-colors duration-300">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black z-40"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-marble-cream shadow-2xl border-l border-wood-medium/30 z-50 p-8 flex flex-col justify-between min-h-screen-dvh"
            >
              <div>
                <div className="flex items-center justify-between border-b border-wood-medium/30 pb-4 mb-6">
                  <h3 className="font-serif text-2xl font-bold text-coffee-espresso flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-amber-gold" />
                    Shopping Cart
                  </h3>
                  <button
                    onClick={() => setShowCart(false)}
                    className="p-2 hover:bg-wood-light/50 rounded-full transition-colors text-coffee-espresso"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 p-3 bg-white rounded-xl border border-wood-medium/10 shadow-sm"
                    >
                      <div className="relative w-16 h-16 bg-wood-light rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={60}
                          height={60}
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-coffee-espresso">{item.name}</h4>
                        <p className="text-xs text-coffee-espresso/60 mt-0.5">Qty: 1</p>
                      </div>
                      <div className="text-right">
                        <span className="font-serif font-bold text-sm text-coffee-espresso">
                          ${item.price}
                        </span>
                        <button className="block text-xs text-amber-gold hover:text-coffee-espresso transition-colors mt-2">
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-wood-medium/30 pt-6 mt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-coffee-espresso/70 tracking-wider uppercase text-sm">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl font-bold text-coffee-espresso">$47.47</span>
                </div>
                <button className="w-full bg-coffee-espresso text-white hover:bg-amber-gold py-4 rounded-xl tracking-wider uppercase font-semibold text-sm transition-all duration-300 shadow-md shadow-coffee-espresso/20 flex items-center justify-center gap-2">
                  Proceed to Checkout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-marble-cream flex flex-col justify-center items-center min-h-screen-dvh md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link, idx) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={link.name}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-serif text-3xl tracking-widest ${
                        isActive
                          ? 'text-amber-gold font-bold'
                          : 'text-coffee-espresso hover:text-amber-gold transition-colors duration-300'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Contact Shortcuts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-12 text-center"
            >
              <p className="text-xs tracking-widest uppercase text-coffee-espresso/50 mb-2">
                Visit Us in Ao Nang
              </p>
              <p className="font-serif text-coffee-espresso font-semibold">Open Daily 8:00 - 18:00</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
