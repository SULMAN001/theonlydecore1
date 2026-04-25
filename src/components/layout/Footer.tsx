"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronUp, 
  Send 
} from 'lucide-react';

// --- Local SVGs to avoid Library Import Issues ---
const InstagramSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

export default function Footer() {
  const [instaPosts, setInstaPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchInstagram = async () => {
      try {
        // Fetching from your specific RSS feed converted to JSON
        const response = await fetch(
          `https://api.rss2json.com/v1/api.json?rss_url=https://rss.app/feeds/cegTXzng5NAiviLC.xml`
        );
        const data = await response.json();
        if (data.status === 'ok') {
          setInstaPosts(data.items.slice(0, 6));
        }
      } catch (error) {
        console.error("Instagram Feed Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInstagram();
  }, []);

  return (
    <footer className="relative bg-[#000000] text-white pt-24 pb-12 overflow-hidden border-t border-white/5 font-sans">
      {/* Decorative Gold Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* 1. LIVE INSTAGRAM GRID */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[#D4AF37] tracking-[0.4em] uppercase text-[10px] block mb-2 font-bold">Live Portfolio</span>
              <h4 className="font-serif text-2xl tracking-tight text-white/90">@theonlydecore</h4>
            </div>
            <a 
              href="https://www.instagram.com/theonlydecore" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-widest border-b border-white/20 pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-500"
            >
              Follow Us
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {loading ? (
              [...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-white/5 animate-pulse" />
              ))
            ) : (
              instaPosts.map((post, index) => {
                // Extract image from description if thumbnail is missing
                const descImage = post.description?.match(/src="([^"]+)"/)?.[1];
                const imageSrc = post.thumbnail || post.enclosure?.link || descImage || null;

                return (
                  <motion.a 
                    key={index}
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 0.98 }}
                    className="relative aspect-square group overflow-hidden bg-[#111] block"
                  >
                    <img 
                      src={imageSrc} 
                      alt={post.title || "Wedding Decor"} 
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110" 
                      onError={(e) => { 
                        const target = e.target as HTMLImageElement;
                        target.style.opacity = '0.3'; // Fallback if image fails
                      }}
                    />
                    <div className="absolute inset-0 bg-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <InstagramSVG /> 
                    </div>
                  </motion.a>
                );
              })
            )}
          </div>
        </div>

        {/* 2. FOOTER MAIN CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl tracking-tighter">
              TheOnly<span className="text-[#D4AF37] font-light italic">Decore</span>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Turning your dream events into reality with bespoke designs and unparalleled attention to detail.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/theonlydecore" target="_blank" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-500">
                <InstagramSVG />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-500">
                <FacebookSVG />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-500">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="space-y-6">
            <h4 className="text-[#D4AF37] uppercase text-[10px] tracking-[0.4em] font-bold">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Portfolio', 'Packages', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-white/40 hover:text-white text-sm transition-colors duration-300 flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-[#D4AF37] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Contact Info */}
          <div className="space-y-6">
            <h4 className="text-[#D4AF37] uppercase text-[10px] tracking-[0.4em] font-bold">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <Phone size={14} className="text-[#D4AF37]" />
                <span className="text-sm text-white/50 group-hover:text-white transition-colors">+92 300 1234567</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <Mail size={14} className="text-[#D4AF37]" />
                <span className="text-sm text-white/50 group-hover:text-white transition-colors text-ellipsis overflow-hidden">theonlydecore@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                <MapPin size={14} className="text-[#D4AF37]" />
                <span className="text-sm text-white/50 group-hover:text-white transition-colors">Rawalpindi, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Elegant Newsletter */}
          <div className="space-y-6">
            <h4 className="text-[#D4AF37] uppercase text-[10px] tracking-[0.4em] font-bold">Stay Updated</h4>
            <p className="text-white/40 text-[11px] leading-relaxed">Join our mailing list for venue inspiration and exclusive event packages.</p>
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/10 py-3 px-0 text-sm outline-none focus:border-[#D4AF37] transition-colors placeholder:text-white/10"
              />
              <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-[#D4AF37] hover:translate-x-1 transition-transform">
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* 3. COPYRIGHT & SCROLL TO TOP */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/10 text-[9px] uppercase tracking-[0.2em] font-medium">
            © {new Date().getFullYear()} TheOnlyDecore. Design for Grand Moments.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-4 text-white/20 hover:text-white transition-all duration-500"
          >
            <span className="text-[9px] uppercase tracking-[0.4em] opacity-50 group-hover:opacity-100">Back to top</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:shadow-[0_0_15px_rgba(212,175,55,0.15)] transition-all">
              <ChevronUp size={16} className="group-hover:-translate-y-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}