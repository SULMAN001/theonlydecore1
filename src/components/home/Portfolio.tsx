"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Volume2, ChevronDown } from 'lucide-react';

const categories = [
  "All", 
  "Home Lights", 
  "Mehndi", 
  "Barat", 
  "Lounge Decor", 
  "Corporate", 
  "Walima",
  "indoor events(Mayoun,Dholki,Ubtan)"
];

const projects = [
  { id: 1, category: "Barat", type: "image", title: "Royal Entry", src: "/images/p1.jpeg" },
  { id: 2, category: "Walima", type: "image", title: "Floral Stage", src: "/images/p2.jpeg" },
  { id: 3, category: "Mehndi", type: "image", title: "Vibrant Decor", src: "/images/p3.jpeg" },
  { id: 4, category: "Home Lights", type: "image", title: "House Lighting", src: "/images/p4.jpeg" },
  { id: 5, category: "Lounge Decor", type: "image", title: "Modern Seating", src: "/images/p5.jpeg" },
  { id: 6, category: "Mehndi", type: "video", title: "Henna Highlights", src: "/vedios/ved1.mp4" },
  { id: 7, category: "Barat", type: "video", title: "Barat Entrance", src: "/vedios/ved2.mp4" },
  { id: 8, category: "Corporate", type: "video", title: "Gala Event", src: "/vedios/ved3.mp4" },
  { id: 9, category: "indoor events(Mayoun,Dholki,Ubtan)", type: "video", title: "Indoor Setup", src: "/vedios/ved4.mp4" },
  { id: 10, category: "Walima", type: "video", title: "Walima Reception", src: "/vedios/ved5.mp4" },
  { id: 11, category: "Home Lights", type: "video", title: "Night Glow", src: "/vedios/ved6.mp4" },
  { id: 12, category: "Lounge Decor", type: "video", title: "Lounge Vibes", src: "/vedios/ved7.mp4" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(5); // Start with 5 items

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  // Slice the projects based on visibleCount
  const displayedProjects = filteredProjects.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6); // Load 6 more items on click
  };

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setVisibleCount(5); // Reset count when filter changes
  };

  return (
    <section id="portfolio" className="py-24 bg-luxury-cream px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <span className="text-luxury-gold tracking-[0.3em] uppercase text-sm mb-4 block font-sans">
            Our Masterpieces
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-luxury-charcoal">
            Event Gallery
          </h2>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`whitespace-nowrap font-sans text-xs uppercase tracking-widest pb-2 transition-all border-b-2 font-medium ${
                filter === cat 
                  ? "border-luxury-gold text-luxury-charcoal" 
                  : "border-transparent text-gray-400 hover:text-luxury-charcoal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {displayedProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className="relative group overflow-hidden aspect-[4/5] shadow-xl bg-black"
              >
                {project.type === "video" ? (
                  <video 
                    src={project.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onMouseEnter={(e) => (e.currentTarget.muted = false)}
                    onMouseLeave={(e) => (e.currentTarget.muted = true)}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                  />
                ) : (
                  <img 
                    src={project.src} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80"
                  />
                )}

                {/* Video Play Indicator */}
                {project.type === "video" && (
                  <div className="absolute top-4 right-4 z-10 text-white/70 group-hover:text-luxury-gold transition-colors flex items-center gap-2">
                    <Volume2 size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Play size={20} fill="currentColor" />
                  </div>
                )}
                
                {/* Luxury Hover Overlay */}
                <div className="absolute inset-0 bg-luxury-charcoal/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center text-center p-8 z-20 pointer-events-none">
                  <p className="text-luxury-gold text-xs uppercase tracking-[0.2em] mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-2xl text-white mb-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {project.title}
                  </h3>
                  <div className="w-12 h-[1px] bg-luxury-gold mb-6" />
                  <button className="text-white text-xs uppercase tracking-widest border border-white/30 px-6 py-2 hover:bg-white hover:text-luxury-charcoal transition-all pointer-events-auto">
                    View Project
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Load More Button */}
       {/* Load More Button - High Visibility Version */}
{visibleCount < filteredProjects.length && (
  <div className="mt-20 text-center">
    <div className="flex flex-col items-center gap-6">
      {/* Decorative Line */}
      <div className="w-px h-12 bg-gradient-to-b from-transparent to-luxury-gold" />
      
      <button 
        onClick={handleLoadMore}
        className="group relative flex flex-col items-center gap-3 outline-none"
      >
        <span className="text-[11px] uppercase tracking-[0.5em] text-luxury-charcoal font-bold group-hover:text-luxury-gold transition-colors duration-500">
          Discover More
        </span>
        
        {/* Animated Circle Button */}
        <div className="relative flex items-center justify-center w-14 h-14 bg-black rounded-full shadow-2xl group-hover:bg-luxury-gold transition-all duration-700">
          <ChevronDown 
            className="text-white group-hover:text-black transition-colors duration-500" 
            size={24} 
          />
          
          {/* Pulsing ring around the button */}
          <div className="absolute inset-0 rounded-full border border-black group-hover:scale-150 group-hover:opacity-0 transition-all duration-700" />
        </div>
      </button>

      {/* Counter Label */}
      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-2">
        Showing {visibleCount} of {filteredProjects.length} Masterpieces
      </p>
    </div>
  </div>
)}
        
      </div>
    </section>
  );
}