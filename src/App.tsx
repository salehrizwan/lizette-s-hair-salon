import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, Star, Phone, Calendar, Heart, Award, 
  Sparkles, Smile, Check, ArrowRight, Menu, X, 
  Instagram, Facebook, ShieldCheck, Clock, MapPin, 
  HelpCircle, Sparkle
} from 'lucide-react';

import { SERVICES, WHY_CHOOSE_US, STYLISTS, IMAGES } from './data';
import BookingModal from './components/BookingModal';
import GallerySection from './components/GallerySection';
import ReviewSection from './components/ReviewSection';
import ContactSection from './components/ContactSection';
import { Service } from './types';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [activeServiceTab, setActiveServiceTab] = useState<string>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  // Scroll listener for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openBookingForService = (id: string) => {
    setSelectedServiceId(id);
    setBookingOpen(true);
  };

  const handleBookNowBtn = () => {
    setSelectedServiceId(undefined);
    setBookingOpen(true);
  };

  const filteredServices = SERVICES.filter(s => {
    if (activeServiceTab === 'all') return true;
    return s.category === activeServiceTab;
  });

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const FAQ_ITEMS = [
    {
      q: "Do I need to book an appointment or do you accept walk-ins?",
      a: "While we highly recommend booking an appointment online to secure your preferred stylist and eliminate wait times, we gladly welcome walk-ins based on our daily availability!"
    },
    {
      q: "Can I cancel or reschedule my appointment?",
      a: "Yes, absolutely! You can cancel or manage your appointments directly on our website via the 'My Bookings' tab, or give us a quick call at +1 817-744-0962 at least 24 hours in advance."
    },
    {
      q: "Where is Lizette's Hair Salon located in Haltom City?",
      a: "We are located at 4201-A Broadway Ave, Haltom City, TX 76117. We have free storefront parking for all salon guests!"
    },
    {
      q: "What products do you use for hair coloring?",
      a: "We use only professional, nourishing, low-ammonia coloring formulas rich in botanicals to ensure maximum hair shine, strength, and shade durability."
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F8] flex flex-col font-sans selection:bg-brand-pink-200">
      
      {/* 1. Header & Navigation */}
      <header 
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md py-3 shadow-md border-stone-100' 
            : 'bg-transparent py-5 border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo Brand */}
          <button 
            id="logo-home-trigger"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-9 h-9 bg-brand-charcoal text-white rounded-full flex items-center justify-center group-hover:bg-brand-pink-600 transition-colors">
              <Scissors size={18} className="transform -rotate-45" />
            </div>
            <div className="text-left">
              <span className="font-serif text-lg font-bold tracking-tight text-stone-950 block">
                Lizette's Salon
              </span>
              <span className="text-[9px] font-bold text-brand-pink-600 font-display uppercase tracking-widest block -mt-1">
                Haltom City
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-stone-600">
            {['Services', 'Why Choose Us', 'Gallery', 'Reviews', 'Contact'].map((item) => {
              const elementId = item.toLowerCase().replace(/\s+/g, '-');
              return (
                <button
                  key={item}
                  id={`nav-link-${elementId}`}
                  onClick={() => scrollToSection(`${elementId}-section`)}
                  className="hover:text-brand-pink-600 transition-colors cursor-pointer"
                >
                  {item}
                </button>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+18177440962"
              className="text-xs font-bold text-stone-700 hover:text-brand-pink-600 transition-colors flex items-center gap-1"
            >
              <Phone size={14} /> +1 817-744-0962
            </a>
            <button
              id="header-book-button"
              onClick={handleBookNowBtn}
              className="px-6 py-2.5 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile menu toggle button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-800 hover:bg-stone-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 right-0 z-35 bg-white border-b border-stone-200 shadow-lg md:hidden overflow-hidden"
          >
            <div className="p-6 space-y-4 flex flex-col font-sans">
              {['Services', 'Why Choose Us', 'Gallery', 'Reviews', 'Contact'].map((item) => {
                const elementId = item.toLowerCase().replace(/\s+/g, '-');
                return (
                  <button
                    key={item}
                    id={`mobile-link-${elementId}`}
                    onClick={() => scrollToSection(`${elementId}-section`)}
                    className="text-left text-sm font-bold text-stone-700 hover:text-brand-pink-600 py-1"
                  >
                    {item}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-stone-100 flex flex-col gap-3">
                <a 
                  href="tel:+18177440962"
                  className="py-2 px-4 border border-stone-200 rounded-xl text-center text-xs font-bold text-stone-700 flex items-center justify-center gap-2"
                >
                  <Phone size={14} /> Call +1 817-744-0962
                </a>
                <button
                  id="mobile-book-button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleBookNowBtn();
                  }}
                  className="py-3 bg-brand-pink-600 hover:bg-brand-pink-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider text-center"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* 2. Hero Section */}
      <section id="hero-section" className="relative pt-32 pb-20 md:py-32 overflow-hidden bg-gradient-to-br from-[#FCF8F8] to-[#F5EFF1]">
        {/* Soft background accents */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-brand-pink-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-pink-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Typography */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-pink-100/60 rounded-full text-brand-pink-700 text-xs font-bold uppercase tracking-wide">
                <Sparkles size={12} /> Beautifully Styled Hair Care
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-brand-charcoal leading-tight">
                Professional Hair Care & Beauty Services in <span className="text-brand-pink-600 italic">Haltom City</span>
              </h1>
              
              <p className="text-stone-600 font-sans text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
                Haircuts, Hair Color, Styling & Beauty Services – Helping You Look and Feel Your Best. Discover personalized styling in our friendly Texas neighborhood space.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  id="hero-book-trigger"
                  onClick={handleBookNowBtn}
                  className="px-8 py-4 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
                >
                  Book Appointment
                </button>
                <a
                  href="tel:+18177440962"
                  className="px-8 py-4 bg-white hover:bg-stone-50 text-stone-900 border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                >
                  <Phone size={14} className="text-brand-pink-600" />
                  Call Now
                </a>
              </div>

              {/* Social Metrics Anchor */}
              <div className="pt-6 border-t border-stone-200/80 grid grid-cols-3 gap-4 max-w-md">
                <div>
                  <span className="text-2xl md:text-3xl font-serif font-black text-brand-charcoal">4.5★</span>
                  <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">98 Google Reviews</span>
                </div>
                <div>
                  <span className="text-2xl md:text-3xl font-serif font-black text-brand-charcoal">12+</span>
                  <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">Years Experience</span>
                </div>
                <div>
                  <span className="text-2xl md:text-3xl font-serif font-black text-brand-charcoal">100%</span>
                  <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">Happy Clients</span>
                </div>
              </div>

            </div>

            {/* Right Column Immersive Graphic */}
            <div className="lg:col-span-5 relative">
              {/* Backing stylized box framing */}
              <div className="absolute inset-0 bg-brand-pink-200 rounded-3xl transform rotate-3 scale-95 opacity-50 pointer-events-none" />
              <div className="absolute inset-0 bg-brand-charcoal rounded-3xl transform -rotate-1 scale-98 opacity-10 pointer-events-none" />
              
              {/* Hero Photo Card */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform transition-transform duration-500 hover:scale-[1.01]">
                <img 
                  src={IMAGES.hero} 
                  alt="Lizette's Salon Interior" 
                  className="w-full h-80 sm:h-[400px] object-cover pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float HUD card inside Hero */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-2xl flex justify-between items-center shadow-md">
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase tracking-widest font-bold text-brand-pink-600">Walk-Ins Welcome</span>
                    <h4 className="text-stone-950 font-serif font-bold text-sm">4201-A Broadway Ave</h4>
                    <p className="text-[10px] text-stone-500 font-sans font-medium">Haltom City, TX 76117</p>
                  </div>
                  <button 
                    onClick={() => scrollToSection('contact-section')}
                    className="p-3 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-xl transition-colors"
                  >
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. About Us Section */}
      <section id="about-us-section" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Photos */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src={IMAGES.womenStyling} 
                  alt="Chic Blonde Styling" 
                  className="rounded-2xl object-cover h-48 w-full shadow-sm" 
                  referrerPolicy="no-referrer"
                />
                <div className="p-5 bg-brand-pink-50 rounded-2xl border border-brand-pink-100 flex flex-col justify-center text-center">
                  <Heart size={24} className="mx-auto text-brand-pink-600 mb-2" />
                  <span className="font-serif font-black text-xl text-brand-charcoal">Friendly</span>
                  <p className="text-[10px] text-stone-500 font-sans uppercase tracking-widest">Cozy Environment</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="p-5 bg-brand-charcoal text-white rounded-2xl flex flex-col justify-center text-center">
                  <Award size={24} className="mx-auto text-brand-pink-400 mb-2" />
                  <span className="font-serif font-black text-xl text-white">Licensed</span>
                  <p className="text-[10px] text-stone-400 font-sans uppercase tracking-widest">Salon Artists</p>
                </div>
                <img 
                  src={IMAGES.hairColoring} 
                  alt="Active Hair Coloring" 
                  className="rounded-2xl object-cover h-48 w-full shadow-sm" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Typography */}
            <div className="space-y-6 text-left">
              <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
                Passion for Beautiful Results & Personal Care
              </h2>
              
              <div className="text-stone-600 text-sm md:text-base space-y-4 font-sans leading-relaxed">
                <p>
                  At <strong>Lizette's Hair Salon</strong>, we're passionate about helping our clients look and feel their best. From stylish haircuts to coloring and beauty services, our experienced team provides personalized care in a welcoming environment.
                </p>
                <p>
                  We understand that your hair is a reflection of your unique identity. That’s why we take the time to listen, consult, and craft custom treatments designed specifically for you. Come experience high-quality styling in Haltom City!
                </p>
              </div>

              {/* Owner Quote */}
              <div className="p-4 bg-stone-50 rounded-2xl border-l-4 border-brand-pink-500 italic text-stone-700 text-xs font-serif leading-relaxed">
                "We don't just cut hair; we sculpt confidence and glow. Every client leaves here holding their head high, feeling like the absolute best version of themselves."
                <span className="block not-italic font-bold font-sans text-[10px] text-stone-500 uppercase tracking-wider mt-2">— Lizette Ramirez, Founder</span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 4. Our Services Section */}
      <section id="services-section" className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section title */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-100/60 px-3 py-1 rounded-full inline-block mb-3">
              Explore Services
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
              Our Professional Salon Services
            </h2>
            <p className="mt-3 text-stone-600 font-sans text-sm md:text-base">
              Select any category below to filter our hair coloring, precision cutting, and restorative beauty treatments. Book online today!
            </p>
          </div>

          {/* Service Categories Sub-Nav */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {[
              { value: 'all', label: 'All Services' },
              { value: 'haircuts', label: 'Haircuts' },
              { value: 'coloring', label: 'Coloring & Highlights' },
              { value: 'styling', label: 'Styling & Blowouts' },
              { value: 'treatments', label: 'Scalp & Hair Treatments' },
            ].map((tab) => (
              <button
                key={tab.value}
                id={`btn-service-tab-${tab.value}`}
                onClick={() => setActiveServiceTab(tab.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeServiceTab === tab.value
                    ? 'bg-brand-charcoal text-white shadow-sm font-bold'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid of Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((srv) => (
                <motion.div
                  key={srv.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200/50 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-brand-pink-200 transition-all group"
                >
                  <div>
                    {/* Service Photo with Aspect Ratio constraint */}
                    <div className="h-44 overflow-hidden relative bg-stone-100">
                      <img 
                        src={srv.image} 
                        alt={srv.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 right-3 bg-brand-charcoal/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {srv.category}
                      </span>
                    </div>

                    {/* Description block */}
                    <div className="p-6 space-y-2">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-serif font-bold text-stone-900 text-base md:text-lg group-hover:text-brand-pink-600 transition-colors">
                          {srv.name}
                        </h4>
                      </div>
                      <p className="text-xs text-stone-500 leading-relaxed font-sans line-clamp-3">
                        {srv.description}
                      </p>
                      
                      <div className="flex items-center gap-4 pt-1 text-xs text-stone-400 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock size={12} className="text-stone-300" /> {srv.duration}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-200" />
                        <span className="text-stone-500 font-semibold">Pay in salon</span>
                      </div>
                    </div>
                  </div>

                  {/* Purchase/Book foot */}
                  <div className="px-6 pb-6 pt-2 bg-stone-50/50 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-stone-400 tracking-wider">Starting at</span>
                      <span className="font-serif text-lg font-bold text-stone-950">{srv.price}</span>
                    </div>
                    <button
                      id={`book-service-btn-${srv.id}`}
                      onClick={() => openBookingForService(srv.id)}
                      className="px-4 py-2 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5"
                    >
                      Book <ArrowRight size={12} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>


      {/* 5. Why Choose Us Section */}
      <section id="why-choose-us-section" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col Info Cards (7 Cols equivalent) */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="space-y-3 text-left">
                <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block">
                  Our Guarantee
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
                  Why Haltom City Chooses Lizette's
                </h2>
                <p className="text-stone-600 font-sans text-sm md:text-base max-w-lg">
                  We strive to establish a lasting, trusted relationship with every client. Our salon is built on five key promises of premium excellence:
                </p>
              </div>

              {/* Bento styled key list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_US.map((item, index) => {
                  const icons = [Award, Heart, Sparkle, ShieldCheck, Smile];
                  const SelectedIcon = icons[index % icons.length];
                  return (
                    <div 
                      key={item.title} 
                      className="p-5 rounded-2xl border border-stone-100 bg-stone-50/50 hover:bg-brand-pink-50/10 hover:border-brand-pink-100 transition-all flex gap-3.5 items-start"
                    >
                      <div className="p-2.5 bg-brand-pink-50 text-brand-pink-600 rounded-xl shrink-0">
                        <SelectedIcon size={18} />
                      </div>
                      <div className="space-y-1 text-left">
                        <h4 className="font-serif font-bold text-sm text-stone-900">{item.title}</h4>
                        <p className="text-xs text-stone-500 leading-relaxed font-sans">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Col Promo Frame (5 Cols equivalent) */}
            <div className="lg:col-span-5 relative bg-stone-950 text-white rounded-3xl p-8 overflow-hidden border border-stone-800 shadow-xl flex flex-col justify-between h-[360px] lg:h-[450px]">
              {/* Background abstract overlay */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand-pink-600/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 space-y-4">
                <span className="font-mono text-[10px] uppercase text-brand-pink-400 tracking-widest font-bold">Special Announcement</span>
                <h3 className="font-serif text-2xl md:text-3xl text-white font-medium">Ready for your new summer style?</h3>
                <p className="text-xs text-stone-400 font-sans leading-relaxed">
                  Join our text notifications or book online today to receive seasonal updates, premium hair care advice, and direct alerts about our Haltom City holiday specials.
                </p>
              </div>

              <div className="relative z-10 p-5 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase tracking-widest text-stone-400 font-bold block">Questions or Booking?</span>
                  <a href="tel:+18177440962" className="font-serif font-black text-white hover:text-brand-pink-400 text-base block transition-colors">+1 817-744-0962</a>
                </div>
                <button
                  id="why-choose-book-trigger"
                  onClick={handleBookNowBtn}
                  className="px-4 py-2 bg-brand-pink-600 hover:bg-brand-pink-700 text-white rounded-xl text-[10px] uppercase font-bold tracking-wider transition-colors"
                >
                  Book Online &rarr;
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Meet Our Stylist Experts */}
      <section id="stylists-section" className="py-20 bg-stone-50 border-t border-stone-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block mb-3">
              Team of Experts
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
              Meet Our Passionate Stylists
            </h2>
            <p className="mt-3 text-stone-600 font-sans text-sm md:text-base">
              Talented professionals dedicated to precision, artistry, and keeping your hair healthy and beautiful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STYLISTS.map((sty) => (
              <div 
                key={sty.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200/50 shadow-sm flex flex-col hover:shadow-md transition-all group"
              >
                <div className="h-64 overflow-hidden relative bg-stone-100">
                  <img 
                    src={sty.image} 
                    alt={sty.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-brand-charcoal/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-bold">
                    ★ {sty.rating} Rating
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-stone-900 text-lg">{sty.name}</h3>
                    <p className="text-xs text-brand-pink-600 font-semibold uppercase tracking-wider">{sty.role}</p>
                    <p className="text-xs text-stone-500 leading-relaxed font-sans pt-1">
                      {sty.bio}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <span className="block text-[9px] uppercase font-bold text-stone-400 tracking-wider">Specialties:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {sty.specialties.map((spec) => (
                        <span key={spec} className="px-2.5 py-1 bg-stone-100 rounded-lg text-[10px] font-medium text-stone-600">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 6. Portfolio Gallery */}
      <GallerySection />


      {/* 7. Reviews Section */}
      <ReviewSection />


      {/* FAQ Section */}
      <section id="faq-section" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl font-serif text-stone-900 font-medium tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => (
              <div 
                key={idx}
                className="border border-stone-200/60 rounded-2xl bg-stone-50/50 overflow-hidden text-left"
              >
                <button
                  id={`faq-btn-${idx}`}
                  onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                  className="w-full p-5 flex justify-between items-center text-left text-sm font-semibold text-stone-900 hover:text-brand-pink-600 transition-colors"
                >
                  <span className="flex items-center gap-2 font-serif text-sm sm:text-base">
                    <HelpCircle size={16} className="text-brand-pink-500 shrink-0" />
                    {item.q}
                  </span>
                  <span className="text-stone-400 font-bold text-lg leading-none">
                    {activeFAQ === idx ? '−' : '+'}
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {activeFAQ === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans border-t border-stone-200/20">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 8. Contact Section & Map */}
      <ContactSection />


      {/* 9. Footer */}
      <footer className="bg-stone-950 text-stone-400 pt-16 pb-8 border-t border-stone-900 font-sans">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-brand-pink-600 text-white rounded-full flex items-center justify-center">
                <Scissors size={16} className="transform -rotate-45" />
              </div>
              <span className="font-serif text-lg font-bold tracking-tight">
                Lizette's Hair Salon
              </span>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              We are passionate about helping clients look and feel their absolute best with tailored cuts, rich balayage colors, and luxury hair therapies in Haltom City, Texas.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-brand-pink-600 rounded-full hover:text-white transition-all text-stone-400">
                <Instagram size={14} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-brand-pink-600 rounded-full hover:text-white transition-all text-stone-400">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-brand-pink-500 pl-2">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2.5 text-xs">
              {['Services', 'Why Choose Us', 'Gallery', 'Reviews', 'Contact'].map((item) => {
                const elementId = item.toLowerCase().replace(/\s+/g, '-');
                return (
                  <button
                    key={item}
                    id={`footer-link-${elementId}`}
                    onClick={() => scrollToSection(`${elementId}-section`)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-brand-pink-500 pl-2">
              Our Services
            </h4>
            <div className="flex flex-col gap-2.5 text-xs">
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors">Women's Haircuts</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors">Men's Classic & Fades</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors">Premium Highlights</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors">Signature Blowouts</button>
              <button onClick={() => scrollToSection('services-section')} className="text-left hover:text-white transition-colors">Keratin Treatments</button>
            </div>
          </div>

          {/* Col 4 */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-brand-pink-500 pl-2">
              Salon Location
            </h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-start gap-2 text-stone-400">
                <MapPin size={14} className="text-brand-pink-400 shrink-0 mt-0.5" />
                <span>4201-A Broadway Ave,<br />Haltom City, TX 76117, USA</span>
              </p>
              <p className="flex items-center gap-2 text-stone-400 pt-1">
                <Phone size={14} className="text-brand-pink-400 shrink-0" />
                <a href="tel:+18177440962" className="hover:text-white transition-colors">+1 817-744-0962</a>
              </p>
              <p className="flex items-start gap-2 text-stone-400 pt-1">
                <Clock size={14} className="text-brand-pink-400 shrink-0 mt-0.5" />
                <span>Mon-Fri: 11 AM - 7 PM<br />Sat: 10 AM - 6 PM</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-900 text-center text-[10px] text-stone-600 font-sans flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 Lizette's Hair Salon. All rights reserved. Built with pride in Haltom City, Texas.</p>
          <div className="flex gap-4">
            <button id="footer-btn-terms" className="hover:text-white transition-colors">Privacy Policy</button>
            <span>•</span>
            <button id="footer-btn-privacy" className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </footer>


      {/* Floating dynamic Call-To-Action bar for mobile */}
      <div className="md:hidden fixed bottom-4 right-4 z-40 flex flex-col gap-2">
        <a 
          href="tel:+18177440962"
          className="p-3 bg-brand-charcoal text-white rounded-full shadow-lg flex items-center justify-center hover:bg-stone-800 transition-colors border border-stone-800"
        >
          <Phone size={18} />
        </a>
        <button
          id="floating-book-now"
          onClick={handleBookNowBtn}
          className="p-3.5 bg-brand-pink-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-pink-700 transition-colors animate-bounce"
        >
          <Calendar size={18} />
        </button>
      </div>


      {/* 10. Interactive Booking Modal Dialog */}
      <BookingModal 
        isOpen={bookingOpen} 
        onClose={() => setBookingOpen(false)} 
        initialServiceId={selectedServiceId}
      />

    </div>
  );
}
