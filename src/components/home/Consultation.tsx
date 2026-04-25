"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Calendar, Clock } from 'lucide-react';

export default function Consultation() {
  const [formData, setFormData] = useState({
    user_name: '',
    user_date: '',
    user_time: '',
    consultation_method: 'Call',
    user_message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        throw new Error();
      }
    } catch (error) {
      alert("Error sending request. Please check your SMTP settings.");
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="py-24 bg-luxury-cream px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Split Container */}
        <div className="rounded-sm overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-black/5">
          
          {/* LEFT SIDE: Image & Details (Dark/Luxury) */}
          <div className="lg:w-1/2 relative min-h-[500px] lg:h-auto bg-black">
            <img 
              src="/images/p1.jpeg" 
              alt="Luxury Consultation" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[20%]"
            />
            {/* Gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            
            <div className="absolute inset-0 flex flex-col justify-end p-10 lg:p-16 text-white">
              <span className="text-luxury-gold tracking-[0.4em] uppercase text-[10px] mb-4 block">
                The Only Decore
              </span>
              <h3 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">
                Design Your <br/> Masterpiece
              </h3>
              <p className="text-white/60 font-sans text-sm tracking-wide max-w-sm leading-relaxed mb-8">
                Your event deserves an unparalleled touch. Join us for a private consultation to discuss your vision, themes, and expectations.
              </p>
              
              {/* Timing Details */}
              <div className="flex flex-wrap gap-8 border-t border-white/10 pt-8 text-luxury-gold/80">
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-luxury-gold" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-white/40">Availability</span>
                    <span className="text-xs uppercase tracking-wider font-medium">Monday — Saturday</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-luxury-gold" />
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-white/40">Hours</span>
                    <span className="text-xs uppercase tracking-wider font-medium">10:00 AM — 08:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: White Background & Black Form */}
          <div className="lg:w-1/2 p-8 lg:p-20 flex flex-col justify-center bg-white">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="text-center py-10"
                >
                  <CheckCircle2 size={60} className="text-luxury-gold mx-auto mb-6" />
                  <h2 className="font-serif text-3xl text-luxury-charcoal mb-4">Request Received</h2>
                  <p className="text-gray-500 text-sm mb-8">We have received your details and will get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="text-luxury-gold uppercase text-[10px] tracking-[0.3em] font-bold border-b border-luxury-gold pb-1"
                  >
                    Go Back
                  </button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <span className="text-luxury-gold tracking-[0.3em] uppercase text-[10px] mb-4 block font-bold">
                    Booking Inquiry
                  </span>
                  <h2 className="font-serif text-4xl text-luxury-charcoal mb-10 leading-tight">
                    Book a Consultation
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Name */}
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-medium">Full Name</label>
                        <input required type="text" placeholder="John Doe" 
                          onChange={(e) => setFormData({...formData, user_name: e.target.value})}
                          className="w-full bg-transparent border-b border-gray-200 py-2 text-luxury-charcoal outline-none focus:border-black transition-colors placeholder:text-gray-200" />
                      </div>
                      
                      {/* Method */}
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-medium">Method</label>
                        <select required 
                          onChange={(e) => setFormData({...formData, consultation_method: e.target.value})}
                          className="w-full bg-transparent border-b border-gray-200 py-2 text-luxury-charcoal outline-none focus:border-black transition-colors appearance-none cursor-pointer">
                          <option value="Call">Phone Call</option>
                          <option value="Message">WhatsApp Message</option>
                          <option value="Physical">Physical Meeting</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Date */}
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-medium">Date</label>
                        <input required type="date" 
                          onChange={(e) => setFormData({...formData, user_date: e.target.value})}
                          className="w-full bg-transparent border-b border-gray-200 py-2 text-luxury-charcoal outline-none focus:border-black transition-colors" />
                      </div>
                      {/* Time */}
                      <div className="relative">
                        <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-medium">Time</label>
                        <input required type="time" 
                          onChange={(e) => setFormData({...formData, user_time: e.target.value})}
                          className="w-full bg-transparent border-b border-gray-200 py-2 text-luxury-charcoal outline-none focus:border-black transition-colors" />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <label className="text-[10px] uppercase tracking-widest text-gray-400 mb-2 block font-medium">Brief Event Description</label>
                      <textarea placeholder="e.g. Walima Decor at Serena Hotel..." rows={2}
                        onChange={(e) => setFormData({...formData, user_message: e.target.value})}
                        className="w-full bg-transparent border-b border-gray-200 py-2 text-luxury-charcoal outline-none focus:border-black transition-colors resize-none placeholder:text-gray-200"></textarea>
                    </div>

                    {/* BLACK BUTTON */}
                    <button type="submit" disabled={status === 'loading'}
                      className="w-full bg-[#000000] text-white py-5 uppercase text-[11px] tracking-[0.3em] font-bold hover:bg-luxury-gold transition-all duration-500 shadow-lg flex items-center justify-center gap-3">
                      {status === 'loading' ? 'Sending Request...' : 'Confirm Request'}
                      <Send size={14} />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}