import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'plates' | 'dolci' | 'ambiance'>('all');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Group items semantically based on authentic categories
  const filteredImages = GALLERY_IMAGES.filter((img) => {
    const text = img.caption.toLowerCase();
    const isDolci = text.includes('tiramisu') || text.includes('brûlée') || text.includes('chocolate') || text.includes('cioccolato') || text.includes('brownie');
    const isAmbiance = text.includes('facade') || text.includes('storefront') || text.includes('exterior') || text.includes('seating') || text.includes('ambiance');

    if (activeTab === 'all') return true;
    if (activeTab === 'dolci') return isDolci;
    if (activeTab === 'ambiance') return isAmbiance;
    // plates holds the main courses, pasta, appetizers
    return !isDolci && !isAmbiance;
  });

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    const currentFilteredItem = filteredImages[selectedIdx];
    const overallIdxInAll = GALLERY_IMAGES.findIndex(img => img.url === currentFilteredItem.url);
    const newOverallIdx = (overallIdxInAll - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    
    // Find index of the new item in the filtered list
    const newFilteredIdx = filteredImages.findIndex(img => img.url === GALLERY_IMAGES[newOverallIdx].url);
    if (newFilteredIdx !== -1) {
      setSelectedIdx(newFilteredIdx);
    } else {
      setSelectedIdx(0);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx === null) return;
    const currentFilteredItem = filteredImages[selectedIdx];
    const overallIdxInAll = GALLERY_IMAGES.findIndex(img => img.url === currentFilteredItem.url);
    const newOverallIdx = (overallIdxInAll + 1) % GALLERY_IMAGES.length;
    
    // Find index of the new item in the filtered list
    const newFilteredIdx = filteredImages.findIndex(img => img.url === GALLERY_IMAGES[newOverallIdx].url);
    if (newFilteredIdx !== -1) {
      setSelectedIdx(newFilteredIdx);
    } else {
      setSelectedIdx(0);
    }
  };

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[#030303] border-t border-white/5 overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute inset-0 select-none pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Module Title Section */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="flex items-center justify-center space-x-2 text-[#C5A059]">
            <Camera className="w-4 h-4" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase font-semibold">
              REAL CAPTURES & AMBIANCE
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-wide">
            Verified Plating & Dining
          </h2>
          <div className="h-[1px] w-20 bg-[#C5A059]/40 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-neutral-400 font-sans font-light tracking-wide leading-relaxed max-w-lg mx-auto uppercase">
            Captured straight from guest plates. See the honest, exquisite preparation served daily on Newark Avenue.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center flex-wrap gap-3 sm:gap-5 mb-12">
          {([
            { id: 'all', label: 'ALL PHOTOS' },
            { id: 'plates', label: 'PLATES & COURSES' },
            { id: 'dolci', label: 'DOLCI (DESSERTS)' },
            { id: 'ambiance', label: 'AMBIANCE & EXTERIOR' }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedIdx(null);
              }}
              className={`px-4 py-2 text-[10px] font-mono tracking-widest border transition-all duration-300 rounded-none cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#C5A059] text-black border-[#C5A059] font-bold'
                  : 'bg-transparent text-neutral-400 border-white/5 hover:border-[#C5A059]/30 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, idx) => (
              <motion.div
                key={image.url}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => setSelectedIdx(idx)}
                className="group relative aspect-[3/4] bg-neutral-900 border border-white/10 overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Genuine Dish Image */}
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Ambient Soft Vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />
                
                {/* Interactive Glass Hover Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <div className="p-3 bg-[#C5A059] text-black rounded-none shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                {/* Floating Caption & Category Indicator */}
                <div className="absolute bottom-0 inset-x-0 p-5 z-10 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#C5A059] uppercase block mb-1">
                    Verified Guest Photo
                  </span>
                  <p className="font-serif text-sm sm:text-base text-white font-medium line-clamp-2">
                    {image.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Cinematic Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[80] flex items-center justify-center p-4 sm:p-8"
          >
            {/* Top Close Bar */}
            <div className="absolute top-6 left-0 right-0 px-6 sm:px-10 flex justify-between items-center z-[95]">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#C5A059] uppercase">
                YUBI'S 78 • PLATING CHRONICLES ({selectedIdx + 1} / {filteredImages.length})
              </span>
              <button
                onClick={() => setSelectedIdx(null)}
                className="text-neutral-400 hover:text-white p-3 border border-transparent hover:border-[#C5A059]/20 transition-all cursor-pointer bg-neutral-900/40 backdrop-blur-sm"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Left Control */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 text-neutral-400 hover:text-[#C5A059] p-3 sm:p-4 border border-white/5 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all rounded-none z-[90] cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

            {/* Central High-Resolution Plating Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-neutral-950 border border-white/10 overflow-hidden flex flex-col max-h-[85vh] shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
            >
              {/* Image Frame */}
              <div className="relative flex-grow bg-black flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[450px]">
                <img
                  src={filteredImages[selectedIdx].url}
                  alt={filteredImages[selectedIdx].caption}
                  className="max-h-[60vh] object-contain select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Meta Specification Footer */}
              <div className="p-6 sm:p-8 border-t border-white/5 bg-[#080808]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest text-[#C5A059] uppercase block">
                      AUTHENTIC PLATING STANDARD
                    </span>
                    <h3 className="font-serif text-lg sm:text-xl text-neutral-100 font-medium">
                      {filteredImages[selectedIdx].caption}
                    </h3>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-500 whitespace-nowrap">
                    LOCATION: <span className="text-neutral-300">578 NEWARK AVE JC</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Right Control */}
            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 text-neutral-400 hover:text-[#C5A059] p-3 sm:p-4 border border-white/5 bg-neutral-950/40 hover:bg-neutral-950/80 transition-all rounded-none z-[90] cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
