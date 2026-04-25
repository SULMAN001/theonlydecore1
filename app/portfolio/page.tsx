"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Camera, ExternalLink, Award, MapPin, Sparkles, Volume2, X, FileText, Download, CheckCircle } from 'lucide-react';
import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

// --- PDF STYLES ---
const pdfStyles = StyleSheet.create({
  page: { padding: 40, backgroundColor: '#FDFBF7' },
  header: { borderBottomWidth: 1, borderBottomColor: '#D4AF37', paddingBottom: 10, marginBottom: 20 },
  title: { fontSize: 24, color: '#1A1A1A' },
  label: { fontSize: 10, color: '#D4AF37', marginTop: 15, textTransform: 'uppercase' },
  value: { fontSize: 12, color: '#1A1A1A', marginBottom: 5 },
  footer: { position: 'absolute', bottom: 40, left: 40, right: 40, textAlign: 'center', fontSize: 9, color: '#999', borderTopWidth: 1, borderTopColor: '#EEE', paddingTop: 10 }
});

// --- PDF DOCUMENT COMPONENT ---
const QuotePDF = ({ data }: { data: any }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.header}>
        <Text style={pdfStyles.title}>Event Quote Estimate</Text>
        <Text style={{ fontSize: 10, color: '#999' }}>Generated on: {new Date().toLocaleDateString()}</Text>
      </View>
      <Text style={pdfStyles.label}>Client Name</Text>
      <Text style={pdfStyles.value}>{data.name}</Text>
      <Text style={pdfStyles.label}>Event Category</Text>
      <Text style={pdfStyles.value}>{data.category}</Text>
      <Text style={pdfStyles.label}>Services Included</Text>
      <Text style={pdfStyles.value}>• Premium Decor Design{"\n"}• Full On-site Execution{"\n"}• Vendor Management</Text>
      <Text style={pdfStyles.footer}>This is a digital estimate. Official booking requires a signed contract.</Text>
    </Page>
  </Document>
);

const categories = ["All", "Barat", "Walima", "Mehndi", "Home Lights", "Lounge Decor", "Corporate", "indoor events(Mayoun,Dholki,Ubtan)"];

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

const VideoProject = ({ src, title, category, interacted }: any) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const handleEnter = () => {
    if (videoRef.current && interacted) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {}); 
    }
  };
  const handleLeave = () => { if (videoRef.current) videoRef.current.muted = true; };

  return (
    <div className="relative w-full h-full" onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
      <video 
        ref={videoRef} src={src} autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center text-white p-6">
        <Volume2 size={32} className="text-[#D4AF37] mb-4 animate-bounce" />
        <p className="text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">{category}</p>
        <h3 className="font-serif text-2xl mb-4 text-center">{title}</h3>
        {!interacted && <span className="text-[8px] opacity-60 text-center">Click page to enable audio</span>}
      </div>
    </div>
  );
};

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [interacted, setInteracted] = useState(false);
  
  // Quote States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', category: 'Barat' });
  const [isGenerated, setIsGenerated] = useState(false);

  const filtered = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <main className="bg-[#FDFBF7] min-h-screen" onClick={() => setInteracted(true)}>
      
      {/* --- HEADER SECTION --- */}
      <section className="relative pt-44 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2000&auto=format&fit=crop" 
            alt="Background" className="w-full h-full object-cover grayscale opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FDFBF7] via-transparent to-[#FDFBF7]" />
        </div>

        <div className="relative z-10 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-gray-200 pb-12">
            <div className="max-w-2xl">
              <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-[#D4AF37] uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">
                Portfolio Gallery
              </motion.span>
              <h1 className="font-serif text-5xl md:text-7xl text-[#1A1A1A] leading-tight">
                A Legacy of <br/><span className="italic text-[#D4AF37]">Excellence.</span>
              </h1>
            </div>
            <div className="flex gap-10 text-[#1A1A1A]">
              <div className="text-center"><p className="font-serif text-3xl">500+</p><p className="text-[9px] uppercase tracking-widest text-gray-400">Events</p></div>
              <div className="text-center"><p className="font-serif text-3xl">12</p><p className="text-[9px] uppercase tracking-widest text-gray-400">Awards</p></div>
              <div className="text-center"><p className="font-serif text-3xl">100%</p><p className="text-[9px] uppercase tracking-widest text-gray-400">Joy</p></div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 mt-10">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)} className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all relative ${filter === cat ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-black'}`}>
                {cat}
                {filter === cat && <motion.div layoutId="underline" className="h-[2px] bg-[#D4AF37] w-full mt-1" />}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-20">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div layout key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group relative h-[500px] rounded-sm overflow-hidden bg-gray-100 shadow-lg">
              {project.type === "image" ? (
                <>
                  <img src={project.src} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={project.title} />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
                    <p className="text-[#D4AF37] text-[10px] uppercase tracking-widest mb-2">{project.category}</p>
                    <h3 className="font-serif text-2xl mb-6 text-center">{project.title}</h3>
                    <div className="p-3 border border-white/20 rounded-full hover:bg-[#D4AF37] transition-all cursor-pointer"><ExternalLink size={18} /></div>
                  </div>
                </>
              ) : (
                <VideoProject src={project.src} title={project.title} category={project.category} interacted={interacted} />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="py-24 bg-[#1A1A1A] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl mb-16">The Creative Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Sparkles, t: "Vision", d: "Deep dive into your theme requirements." },
              { icon: MapPin, t: "Discovery", d: "Site visits and spatial planning." },
              { icon: Award, t: "Execution", d: "Flawless on-site management." }
            ].map((step, i) => (
              <div key={i} className="space-y-4">
                <step.icon className="mx-auto text-[#D4AF37]" size={32} />
                <h4 className="font-serif text-xl">{step.t}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION (UPDATED TO QUOTE) --- */}
      <section className="py-24 text-center px-6">
        <h2 className="font-serif text-4xl text-[#1A1A1A] mb-8">Ready to define your legacy?</h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1A1A1A] text-white px-12 py-5 rounded-full text-xs uppercase tracking-[0.3em] font-bold hover:bg-[#D4AF37] transition-all shadow-xl flex items-center gap-3 mx-auto"
        >
          <FileText size={16} />
          Get a Custom Quote
        </button>
      </section>

      {/* --- QUOTE MODAL --- */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-[#FDFBF7] w-full max-w-lg p-10 rounded-sm relative">
              <button onClick={() => {setIsModalOpen(false); setIsGenerated(false);}} className="absolute top-6 right-6 text-gray-400 hover:text-black"><X size={24} /></button>

              {!isGenerated ? (
                <div className="space-y-6">
                  <h3 className="font-serif text-3xl text-[#1A1A1A]">Request Estimate</h3>
                  <input 
                    type="text" placeholder="Full Name" className="w-full border-b border-gray-300 bg-transparent py-3 focus:border-[#D4AF37] outline-none"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  <select className="w-full border-b border-gray-300 bg-transparent py-3 focus:border-[#D4AF37] outline-none" onChange={(e) => setFormData({...formData, category: e.target.value})}>
                    {categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <button onClick={() => setIsGenerated(true)} className="w-full bg-[#D4AF37] text-white py-4 uppercase text-[10px] tracking-widest font-bold">Generate Quote</button>
                </div>
              ) : (
                <div className="text-center space-y-6 py-10">
                  <CheckCircle size={60} className="text-green-500 mx-auto" />
                  <h3 className="font-serif text-3xl text-[#1A1A1A]">Estimate Ready</h3>
                  <PDFDownloadLink 
                    document={<QuotePDF data={formData} />} 
                    fileName={`Quote_${formData.name}.pdf`}
                    className="inline-flex items-center gap-3 bg-[#1A1A1A] text-white px-8 py-4 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-[#D4AF37] transition-all"
                  >
                    {({ loading }) => loading ? 'Preparing...' : 'Download PDF Quote'}
                  </PDFDownloadLink>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}