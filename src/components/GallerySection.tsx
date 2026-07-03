import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Categories list
  const CATEGORIES = [
    { value: 'all', label: 'All Work' },
    { value: 'salon', label: 'Salon Interior' },
    { value: 'women', label: 'Women' },
    { value: 'men', label: 'Men' },
    { value: 'coloring', label: 'Coloring' },
    { value: 'treatments', label: 'Treatments' }
  ];

  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  return (
    <section id="gallery-section" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Introduction */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl">
            <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block mb-3">
              Visual Portfolio
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
              Our Latest Creations & Styling
            </h2>
            <p className="mt-3 text-stone-600 font-sans text-sm">
              Take a visual tour inside Lizette's Hair Salon. Browse through our real customer transformations, custom coloring, highlights, sharp fades, and specialized treatments.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-1.5 shrink-0 bg-stone-50 p-1 rounded-xl border border-stone-200/50">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                id={`gallery-filter-${cat.value}`}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeCategory === cat.value
                    ? 'bg-brand-charcoal text-white shadow-sm'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden bg-stone-100 aspect-square border border-stone-100/50 cursor-pointer shadow-sm hover:shadow-md"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Styled Image */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] font-bold text-brand-pink-400 uppercase tracking-widest mb-1 font-display">
                    {item.category}
                  </span>
                  <h4 className="text-white font-serif text-base font-semibold leading-tight flex items-center justify-between">
                    {item.title}
                    <Maximize2 size={16} className="text-stone-300 group-hover:text-brand-pink-400 transition-colors" />
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Gallery Stats indicator */}
        <p className="mt-8 text-center text-xs text-stone-400 font-sans italic">
          * Showing {filteredItems.length} styles and interior photos. Book an appointment today to start your transformation.
        </p>

      </div>

      {/* Fullscreen Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div id="lightbox-overlay" className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md select-none">
            {/* Close button */}
            <button
              id="close-lightbox"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 text-stone-400 hover:text-white bg-white/10 hover:bg-white/25 rounded-full transition-all"
            >
              <X size={24} />
            </button>

            {/* Previous slide trigger */}
            <button
              id="lightbox-prev"
              onClick={handlePrev}
              className="absolute left-4 p-3 text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image content container */}
            <div className="max-w-4xl max-h-[80vh] flex flex-col items-center">
              <motion.img
                key={filteredItems[lightboxIndex].id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                src={filteredItems[lightboxIndex].url}
                alt={filteredItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl border border-stone-800"
                referrerPolicy="no-referrer"
              />
              <div className="text-center mt-4 text-white">
                <span className="text-xs uppercase tracking-widest text-brand-pink-400 font-semibold font-display">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="font-serif text-lg font-medium mt-1">
                  {filteredItems[lightboxIndex].title}
                </h4>
                <p className="text-xs text-stone-400 font-mono mt-0.5">
                  {lightboxIndex + 1} of {filteredItems.length}
                </p>
              </div>
            </div>

            {/* Next slide trigger */}
            <button
              id="lightbox-next"
              onClick={handleNext}
              className="absolute right-4 p-3 text-stone-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
