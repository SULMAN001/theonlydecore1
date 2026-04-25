"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Sparkles, Crown, Star, ArrowRight } from 'lucide-react';

const packages = [
  {
    name: "The Essential Collection",
    price: "Starting at 75k",
    description: "Perfect for intimate home events and smaller gatherings.",
    icon: <Star className="text-[#D4AF37]" size={32} />,
    features: [
      "Signature Floral Backdrop",
      "Standard Lighting Setup",
      "Themed Entrance Decor",
      "Stage & Furniture Setup",
      "On-site Execution (4 Hours)"
    ],
    highlight: false
  },
  {
    name: "The Signature Royal",
    price: "Starting at 150k",
    description: "Our most popular choice for grand Barat & Walima ceremonies.",
    icon: <Sparkles className="text-[#D4AF37]" size={32} />,
    features: [
      "Custom Multi-layered Stage Design",
      "Premium Imported Floral Selection",
      "Professional Dynamic Lighting",
      "Lounge & Guest Area Styling",
      "Dedicated Event Coordinator",
      "Full Media Integration Support"
    ],
    highlight: true // This makes the card stand out
  },
  {
    name: "The Grand Legacy",
    price: "Custom Investment",
    description: "A completely bespoke experience where luxury has no limits.",
    icon: <Crown className="text-[#D4AF37]" size={32} />,
    features: [
      "Full Venue Transformation",
      "Exotic Floral Installations",
      "Custom 3D Mapped Projections",
      "VIP Seating Management",
      "Luxury Stationery & Table Scapes",
      "Unlimited Consultation Hours"
    ],
    highlight: false
  }
];

export default function PackagesPage() {
  return (
    <main className="bg-[#FDFBF7] min-h-screen pt-32 pb-20">
      
      {/* --- HEADER --- */}
      <section className="px-6 max-w-7xl mx-auto text-center mb-20">
        <motion.span 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block"
        >
          Investment Tiers
        </motion.span>
        <h1 className="font-serif text-5xl md:text-7xl text-[#1A1A1A] mb-6">
          Curated <span className="italic text-[#D4AF37]">Experiences.</span>
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
          Transparent pricing for extraordinary visions. Choose a starting point or let us tailor a unique legacy for your special day.
        </p>
      </section>

      {/* --- PRICING GRID --- */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {packages.map((pkg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className={`relative p-10 rounded-sm border ${
              pkg.highlight 
                ? 'bg-[#1A1A1A] border-[#D4AF37] text-white shadow-2xl scale-105 z-10' 
                : 'bg-white border-gray-200 text-[#1A1A1A]'
            }`}
          >
            {pkg.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}

            <div className="mb-8">{pkg.icon}</div>
            <h3 className="font-serif text-2xl mb-2">{pkg.name}</h3>
            <p className={`text-xl font-light mb-4 ${pkg.highlight ? 'text-[#D4AF37]' : 'text-[#D4AF37]'}`}>
              {pkg.price}
            </p>
            <p className={`text-xs mb-8 leading-relaxed ${pkg.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
              {pkg.description}
            </p>

            <ul className="space-y-4 mb-12">
              {pkg.features.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-3 text-xs tracking-wide">
                  <Check size={14} className="mt-0.5 flex-shrink-0 text-[#D4AF37]" />
                  <span className={pkg.highlight ? 'text-gray-300' : 'text-gray-600'}>{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/portfolio">
              <button className={`w-full py-4 text-[10px] uppercase tracking-widest font-bold transition-all border ${
                pkg.highlight 
                  ? 'bg-[#D4AF37] border-[#D4AF37] text-black hover:bg-white hover:border-white' 
                  : 'bg-transparent border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white'
              }`}>
                View Examples
              </button>
            </Link>
          </motion.div>
        ))}
      </section>

      {/* --- ADD-ONS SECTION --- */}
      <section className="mt-32 px-6 max-w-5xl mx-auto bg-white border border-gray-100 p-12 text-center shadow-sm">
        <h2 className="font-serif text-3xl mb-4">Beside the Basics</h2>
        <p className="text-gray-500 text-sm mb-10 italic">Customize your collection with our exclusive a-la-carte enhancements.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {["DJ & Sound", "Cold Fire/FX", "Floral Jewelry", "Catering Styling"].map((item, i) => (
            <div key={i} className="text-center">
              <p className="text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">{item}</p>
              <p className="text-[#D4AF37] text-[9px] mt-1">Available</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="mt-32 text-center px-6">
        <h2 className="font-serif text-4xl text-[#1A1A1A] mb-8">Need a Custom Proposal?</h2>
        <Link href="/portfolio">
          <button className="group flex items-center gap-3 bg-[#D4AF37] text-white px-12 py-5 rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:bg-[#1A1A1A] transition-all shadow-xl mx-auto">
            Get Your Quote Now
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </Link>
      </section>

    </main>
  );
}