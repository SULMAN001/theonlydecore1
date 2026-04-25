"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Heart, MapPin, Sparkles, Link } from 'lucide-react';

const stats = [
  { label: "Years of Artistry", value: "10+" },
  { label: "Perfect Events", value: "500+" },
  { label: "Creative Team", value: "25+" },
  { label: "Client Smiles", value: "1000+" },
];

export default function AboutPage() {
  return (
    <main className="bg-[#FDFBF7] min-h-screen">
      
      {/* --- HERO SECTION: THE VISION --- */}
      <section className="relative pt-44 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="md:w-1/2">
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block"
            >
              Our Journey
            </motion.span>
            <h1 className="font-serif text-5xl md:text-7xl text-[#1A1A1A] leading-tight mb-8">
              Turning Spaces Into <br/><span className="italic text-[#D4AF37]">Legacies.</span>
            </h1>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base max-w-lg font-light">
              Under the creative direction of Muhammad Sulman, TheOnlyDecore has evolved from a passionate vision into a leading legacy of bespoke luxury. We don't believe in templates; we believe in storytelling. Based in the heart of the capital, our artisanal team crafts immersive environments that redefine sophistication, ensuring your event is not just celebrated, but remembered.
            </p>
          </div>
          
          <div className="md:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/5] w-full max-w-md ml-auto overflow-hidden rounded-sm shadow-2xl"
            >
              {/* Restoration/Team Crafting Image */}
              <img 
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1500&auto=format&fit=crop" 
                alt="Our Team Crafting a Dream" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="absolute -bottom-6 -left-6 bg-[#D4AF37] p-8 hidden md:block">
              <Quote className="text-black mb-4" size={32} />
              <p className="text-black font-serif italic text-lg leading-tight">
                "We don't just decorate;<br/> we curate masterpieces."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE VALUES: THE PILLARS --- */}
      <section className="py-24 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Our Principles</h2>
            <p className="text-gray-400 text-xs uppercase tracking-widest">Why we are TheOnlyDecore</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {/* Value 1 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto border border-[#D4AF37] flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37] transition-all duration-500">
                <Heart className="text-[#D4AF37] group-hover:text-black" size={28} />
              </div>
              <h4 className="font-serif text-xl mb-4">Passionate Curation</h4>
              <p className="text-gray-400 text-xs leading-relaxed font-light">Every petal, fabric drape, and light source is chosen with intention, ensuring your vision is curated, not just assembled.</p>
            </div>

            {/* Value 2 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto border border-[#D4AF37] flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37] transition-all duration-500">
                <Sparkles className="text-[#D4AF37] group-hover:text-black" size={28} />
              </div>
              <h4 className="font-serif text-xl mb-4">Uncompromising Quality</h4>
              <p className="text-gray-400 text-xs leading-relaxed font-light">Muhammad’s eye for detail demands the finest materials, ensuring your venue meets the highest international standards of luxury.</p>
            </div>

            {/* Value 3 */}
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto border border-[#D4AF37] flex items-center justify-center rounded-full mb-6 group-hover:bg-[#D4AF37] transition-all duration-500">
                <MapPin className="text-[#D4AF37] group-hover:text-black" size={28} />
              </div>
              <h4 className="font-serif text-xl mb-4) ">Reliable Execution</h4>
              <p className="text-gray-400 text-xs leading-relaxed font-light">Our dedicated logistics team operates with absolute precision, providing seamless setup and removal, allowing you to remain present in the moment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-24 px-6 border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="font-serif text-4xl md:text-6xl text-[#1A1A1A] mb-2">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOUNDER SECTION (UPDATED) --- */}
      {/* --- LEADERSHIP SECTION --- */}
      <section className="py-32 px-6 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">The Visionaries</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A]">Design Meets <br/>Strategic Management.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            
            {/* FOUNDER & CREATIVE DIRECTOR */}
            <div className="space-y-8">
              <div className="aspect-[4/5] w-full bg-gray-200 overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 shadow-xl">
                <img 
                  src="/images/imgf1.jpg" 
                  alt="Muhammad Sulman" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="border-l-2 border-[#D4AF37] pl-6">
                  <h3 className="text-black font-bold uppercase tracking-widest text-sm">Muhammad Sulman</h3>
                  <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest">Founder & Creative Director</p>
                </div>
                <p className="text-gray-600 text-sm italic font-light leading-relaxed">
                  "I see myself as a custodian of your most precious memories. True luxury is the flawless harmony of personal touch and creative vision."
                </p>
              </div>
            </div>

            {/* MANAGING DIRECTOR */}
            <div className="space-y-8 md:mt-24">
              <div className="aspect-[4/5] w-full bg-gray-200 overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 shadow-xl">
                {/* Replace with /images/hassam.jpg when ready */}
                <img 
                  src="/images/imgcof.jpg" 
                  alt="Hassam Abbasi" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="border-l-2 border-[#D4AF37] pl-6">
                  <h3 className="text-black font-bold uppercase tracking-widest text-sm">Hassam Abbasi</h3>
                  <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest">Managing Director</p>
                </div>
                <p className="text-gray-600 text-sm italic font-light leading-relaxed">
                  "Excellence is in the execution. My mission is to ensure that the grandest visions are brought to life with absolute operational precision."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-24 bg-[#1A1A1A] text-center">
        <h2 className="font-serif text-4xl text-white mb-8">Ready to define your legacy?</h2>
        <div className="flex justify-center gap-6">
          <Link href="/portfolio">
            <button className="bg-[#D4AF37] text-white px-10 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all shadow-lg">
              Start Your Quote
            </button>
          </Link>
        </div>
      </section>
      
    </main>
  );
}