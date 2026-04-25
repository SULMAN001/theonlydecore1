"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { name: 'Home', href: '/', refresh: true },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Packages', href: '/packages' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md py-3 shadow-sm border-b border-luxury-gold/10' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="group flex flex-col">
          <motion.span 
            className={`font-serif text-2xl tracking-tighter transition-colors duration-300 ${
              isScrolled ? 'text-luxury-charcoal' : 'text-white'
            }`}
          >
            TheOnly<span className="text-luxury-gold">Decore</span>
          </motion.span>
          <div className="h-[1px] w-0 bg-luxury-gold group-hover:w-full transition-all duration-500" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 relative group ${
                isScrolled ? 'text-luxury-charcoal' : 'text-white'
              } hover:text-luxury-gold`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          
          {/* ✅ Desktop Navbar Button */}
          <Link href="/#contact">
            <button className="ml-4 px-6 py-2 bg-luxury-gold text-white text-xs uppercase tracking-widest hover:bg-luxury-charcoal transition-all duration-500">
              Book Now
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={isScrolled ? 'text-luxury-charcoal' : 'text-white'}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 h-screen bg-luxury-charcoal z-[60] flex flex-col items-center justify-center gap-8"
          >
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white"
            >
              <X size={32} />
            </button>

            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                {link.refresh ? (
                  <a 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-white hover:text-luxury-gold"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link 
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-white hover:text-luxury-gold"
                  >
                    {link.name}
                  </Link>
                )}
              </React.Fragment>
            ))}

            {/* ✅ Mobile Menu Button */}
            <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>
              <button className="mt-4 px-10 py-4 border border-luxury-gold text-luxury-gold uppercase tracking-widest font-bold">
                Book Consultation
              </button>
            </Link>

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}