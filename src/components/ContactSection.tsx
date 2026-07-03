import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Clock, CalendarDays, Send, CheckCircle, Navigation, Info } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Simulate sending message
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const mapUrl = "https://www.google.com/maps/dir/?api=1&destination=4201-A+Broadway+Ave,+Haltom+City,+TX+76117";

  return (
    <section id="contact-section" className="py-20 bg-stone-900 text-stone-100 relative overflow-hidden">
      {/* Background visual decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-950/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-display tracking-widest text-xs uppercase text-brand-pink-400 font-bold bg-white/5 border border-white/10 px-3 py-1 rounded-full inline-block mb-3">
            Come Visit Us
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-white font-medium tracking-tight">
            Lizette's Hair Salon in Haltom City
          </h2>
          <p className="mt-3 text-stone-400 font-sans text-sm md:text-base max-w-xl">
            We are conveniently located on Broadway Ave. Reach out to reserve your favorite stylist, ask questions, or drop by for immediate service!
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details & Hours (5 Cols equivalent) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Phone, Address list */}
              <div className="space-y-4">
                
                {/* Address */}
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-3 bg-brand-pink-600/10 text-brand-pink-400 rounded-xl h-fit">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider">Address</span>
                    <p className="text-sm font-medium text-white mt-0.5">
                      4201-A Broadway Ave<br />Haltom City, TX 76117, United States
                    </p>
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-pink-400 hover:text-brand-pink-300 font-semibold flex items-center gap-1 mt-2 transition-colors"
                    >
                      <Navigation size={12} /> Get Directions in Maps
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="p-3 bg-brand-pink-600/10 text-brand-pink-400 rounded-xl h-fit">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-400 tracking-wider">Call or Text</span>
                    <a 
                      href="tel:+18177440962" 
                      className="text-lg font-serif font-semibold text-white hover:text-brand-pink-400 block mt-0.5 transition-colors"
                    >
                      +1 817-744-0962
                    </a>
                    <p className="text-[11px] text-stone-400 mt-1">
                      Give us a call to book or walk in anytime.
                    </p>
                  </div>
                </div>

              </div>

              {/* Hours Card */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-white/10">
                  <span className="text-sm font-serif font-bold text-white flex items-center gap-2">
                    <Clock size={16} className="text-brand-pink-400" /> Business Hours
                  </span>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    Open Now
                  </span>
                </div>
                
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-300">
                    <span>Monday - Friday</span>
                    <span className="font-semibold text-white">11:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between text-stone-300">
                    <span>Saturday</span>
                    <span className="font-semibold text-white">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between text-stone-400">
                    <span>Sunday</span>
                    <span className="italic">Closed</span>
                  </div>
                </div>

                {/* Specific Holiday Attention from prompt! */}
                <div className="mt-3 p-2.5 bg-brand-pink-950/20 rounded-xl border border-brand-pink-900/40 text-[11px] text-brand-pink-300 flex items-start gap-2">
                  <Info size={14} className="shrink-0 text-brand-pink-400 mt-0.5" />
                  <div>
                    <strong>4th of July notice:</strong> Holiday schedules may affect regular salon operational hours. Please call ahead!
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Note */}
            <p className="text-[11px] text-stone-500 font-sans">
              RP57+X6 Haltom City, Texas, USA • Fully licensed beauty professionals.
            </p>
          </div>

          {/* Map Vector Component (4 Cols equivalent) */}
          <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-white/10 bg-stone-950 relative h-72 lg:h-auto flex flex-col justify-between shadow-lg group">
            
            {/* High-Fidelity Vector Map Simulation */}
            <div className="absolute inset-0 select-none opacity-80 group-hover:opacity-100 transition-opacity">
              {/* Simulated Map Layout */}
              <svg className="w-full h-full bg-[#1b1b1b]" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
                {/* Street Lines */}
                <line x1="0" y1="100" x2="400" y2="100" stroke="#2a2a2a" strokeWidth="24" />
                <line x1="0" y1="100" x2="400" y2="100" stroke="#333333" strokeWidth="2" />
                
                {/* Broadway Ave - Core Street */}
                <line x1="120" y1="0" x2="120" y2="300" stroke="#2a2a2a" strokeWidth="40" />
                <line x1="120" y1="0" x2="120" y2="300" stroke="#444444" strokeWidth="2" />
                
                {/* Side Streets */}
                <line x1="0" y1="220" x2="400" y2="220" stroke="#2a2a2a" strokeWidth="16" />
                <line x1="280" y1="0" x2="280" y2="300" stroke="#2a2a2a" strokeWidth="16" />

                {/* Blocks */}
                <rect x="10" y="10" width="90" height="70" rx="8" fill="#222" />
                <rect x="150" y="10" width="110" height="70" rx="8" fill="#222" />
                <rect x="10" y="120" width="90" height="80" rx="8" fill="#222" />
                <rect x="150" y="120" width="110" height="80" rx="8" fill="#222" />
                <rect x="300" y="10" width="90" height="190" rx="8" fill="#222" />
                
                {/* Grid Overlay Dots */}
                <circle cx="50" cy="50" r="1.5" fill="#3a3a3a" />
                <circle cx="200" cy="160" r="1.5" fill="#3a3a3a" />
                <circle cx="340" cy="110" r="1.5" fill="#3a3a3a" />

                {/* Broadway Ave Text Label */}
                <text x="110" y="150" fill="#777" fontSize="10" fontFamily="sans-serif" transform="rotate(-90 110 150)" letterSpacing="2" fontWeight="bold">
                  BROADWAY AVE
                </text>
                
                {/* Broadway Ave Cross Text */}
                <text x="210" y="93" fill="#555" fontSize="8" fontFamily="sans-serif" letterSpacing="1">
                  E BROADWAY ST
                </text>

                {/* HALTOM CITY label */}
                <text x="30" y="270" fill="#444" fontSize="11" fontFamily="serif" letterSpacing="1" fontWeight="bold">
                  Haltom City, TX
                </text>

                {/* Marker Pulse Anchor */}
                <circle cx="120" cy="100" r="16" fill="#f43f5e" fillOpacity="0.2" className="animate-ping" style={{ transformOrigin: '120px 100px' }} />
                <circle cx="120" cy="100" r="6" fill="#f43f5e" />
                
                {/* Pin Tip Pinhead */}
                <path d="M 120,100 C 114,94 114,84 120,78 C 126,84 126,94 120,100 Z" fill="#f43f5e" />
                <circle cx="120" cy="88" r="3" fill="#fff" />
              </svg>
            </div>

            {/* Float HUD controls */}
            <div className="p-4 relative z-10 bg-gradient-to-b from-stone-950/80 to-transparent flex justify-between items-start">
              <div className="bg-stone-900/90 border border-white/10 rounded-xl p-2.5 backdrop-blur-sm max-w-[190px]">
                <h5 className="text-[10px] font-bold text-white uppercase tracking-wider">Selected Location</h5>
                <p className="text-[10px] text-stone-300 font-semibold truncate mt-0.5">Lizette's Hair Salon</p>
                <span className="text-[9px] text-stone-500 font-mono">4201-A Broadway Ave</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <button className="w-7 h-7 bg-stone-900/95 border border-white/10 rounded-lg text-xs font-bold text-white flex items-center justify-center hover:bg-white/10 cursor-pointer">
                  +
                </button>
                <button className="w-7 h-7 bg-stone-900/95 border border-white/10 rounded-lg text-xs font-bold text-white flex items-center justify-center hover:bg-white/10 cursor-pointer">
                  -
                </button>
              </div>
            </div>

            {/* Directions overlay button */}
            <div className="p-4 relative z-10 bg-gradient-to-t from-stone-950/95 to-transparent pt-12">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-brand-pink-600 hover:bg-brand-pink-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:-translate-y-0.5"
              >
                <Navigation size={14} className="animate-pulse" />
                Launch Google Maps Navigation
              </a>
            </div>
          </div>

          {/* Quick Mailer Form (3 Cols equivalent) */}
          <div className="lg:col-span-3 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between relative">
            <h3 className="text-sm font-serif font-bold text-white mb-4 border-b border-white/10 pb-2">
              Send an Quick Message
            </h3>

            {submitted ? (
              <AnimatePresence>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-3"
                >
                  <div className="w-12 h-12 bg-brand-pink-500/10 text-brand-pink-400 rounded-full flex items-center justify-center mx-auto border border-brand-pink-500/20 mb-2">
                    <CheckCircle size={24} />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-white">Message Sent!</h4>
                  <p className="text-[11px] text-stone-400">We'll get back to you shortly.</p>
                </motion.div>
              </AnimatePresence>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    id="contact-input-name"
                    placeholder="E.g., Mary"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-pink-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="contact-input-email"
                    placeholder="optional@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-pink-400 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1">
                    Your Message
                  </label>
                  <textarea
                    required
                    id="contact-input-message"
                    rows={3}
                    placeholder="I want to ask about highlights pricing..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-pink-400 focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-contact-message"
                  className="w-full py-2.5 bg-brand-charcoal hover:bg-brand-pink-600 border border-white/10 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300"
                >
                  <Send size={11} />
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
