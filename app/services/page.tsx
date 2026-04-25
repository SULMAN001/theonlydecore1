"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import { 
  Flower2, 
  Lightbulb, 
  Armchair, 
  Utensils, 
  Castle, 
  Sprout, 
  ArrowRight 
} from 'lucide-react';

// Service Data
const services = [
  {
    title: "Floral Decoration",
    description: "Exquisite floral installations tailored to your theme, from hanging gardens to breathtaking centerpieces.",
    icon: Flower2,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Lighting Decoration",
    description: "Ambiance-driven lighting design including fairy lights, crystal chandeliers, and dramatic uplighting.",
    icon: Lightbulb,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Seating & Stage Setup",
    description: "Grand stage designs and luxury seating arrangements that prioritize both comfort and royal aesthetics.",
    icon: Armchair,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Crockery & Table Setup",
    description: "Premium table landscapes with fine china, gold-rimmed glassware, and silk linens.",
    icon: Utensils,
    image: "https://images.unsplash.com/photo-1478146019767-3a2131155f30?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Event Hall Decoration",
    description: "Complete transformation of ballrooms and venues into immersive, luxury environments.",
    icon: Castle,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Fresh Flower Arrangements",
    description: "Daily-sourced premium blooms curated into bouquets and bespoke botanical art.",
    icon: Sprout,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=800&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.6, ease: "easeOut" } 
  },
  hover: { 
    y: -10, 
    transition: { duration: 0.3 } 
  }
};

export default function ServicesPage() {
  return (
    <main className="bg-[#FDFBF7] min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] uppercase tracking-[0.4em] text-[11px] font-bold mb-4 block"
          >
            TheOnlyDecore Excellence
          </motion.span>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl text-white mb-6 tracking-tight"
          >
            Our <span className="italic text-[#D4AF37]">Services</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/80 max-w-xl mx-auto text-lg font-light leading-relaxed mb-8"
          >
            Crafting unforgettable wedding and event experiences through bespoke design and unparalleled artistry.
          </motion.p>

          <Link href="/#contact">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#D4AF37] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#B8962E] transition-colors shadow-xl"
            >
              Book Consultation
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover="hover"
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg">
                  <service.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
              </div>

              <div className="p-8 space-y-4 flex-grow">
                <h3 className="font-serif text-2xl text-[#1a1a1a] group-hover:text-[#D4AF37] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="pt-4 flex items-center justify-between">
                  <button className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-[#1a1a1a] hover:text-[#D4AF37] transition-colors group/btn">
                    View Details 
                    <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <div className="h-px w-12 bg-[#D4AF37]/30 group-hover:w-20 transition-all duration-500" />
                </div>
              </div>

              <div className="h-1.5 w-0 bg-[#D4AF37] group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ENHANCED FOOTER CTA */}
      <section className="py-24 bg-[#1a1a1a] text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#D4AF37] via-transparent to-transparent opacity-20" />
        </div>

        <div className="relative z-10 space-y-6 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl text-white mb-2">Ready to create magic?</h2>
            <p className="text-white/60 max-w-md mx-auto font-light italic mb-8">
              "We don't just decorate spaces; we curate memories that last a lifetime."
            </p>
            
            <div className="pt-4">
              <Link href="/#portfolio">
                <motion.button 
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(212, 175, 55, 0.3)" 
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative border border-[#D4AF37] text-[#D4AF37] px-12 py-5 rounded-full text-xs uppercase tracking-[0.3em] font-bold overflow-hidden transition-all duration-500"
                >
                  <span className="absolute inset-0 w-0 bg-[#D4AF37] transition-all duration-500 ease-out group-hover:w-full" />
                  <span className="relative z-10 group-hover:text-[#1a1a1a] transition-colors duration-500 flex items-center justify-center gap-3">
                    Start Your Journey
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </span>
                </motion.button>
              </Link>
            </div>

            <p className="mt-8 text-[9px] uppercase tracking-[0.5em] text-white/30">
              Explore Our Portfolio
            </p>
          </motion.div>
        </div>
      </section>

    </main>
  );
}