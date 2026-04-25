"use client";
import React from 'react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image / Video Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" /> 
        <img 
          src="/hero-wedding.jpeg"
          alt="Premium Wedding Setup"
          className="h-full w-full object-cover scale-105 animate-slow-zoom" 
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <span className="text-luxury-gold tracking-[0.3em] uppercase text-sm mb-4 block font-medium">
          Established in Excellence
        </span>
        
        {/* Reverted to 5xl / 7xl size */}
        <h1 className="font-serif text-5xl md:text-7xl text-white mb-8 leading-tight">
          Turning Your Dream Events <br className="hidden md:block" /> Into Reality
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Primary Action Button */}
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto bg-luxury-gold border border-luxury-gold text-white px-8 py-3 uppercase text-[11px] tracking-[0.2em] font-bold transition-all duration-500 hover:bg-transparent hover:text-luxury-gold"
          >
            Book a Consultation
          </button>

          {/* Secondary Action Button */}
          <button 
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto border border-white text-white px-8 py-3 uppercase text-[11px] tracking-[0.2em] font-bold hover:bg-white hover:text-black transition-all duration-500"
          >
            View Gallery
          </button>
        </div>
      </div>
    </section>
  );
}