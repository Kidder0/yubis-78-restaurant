import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, Star, VolumeX, X, FileText } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function MenuShowcase() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'appetizer' | 'pasta' | 'entree' | 'dessert'>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Prevent background-scroll on touch/mobile when dish details are open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedItem]);

  const categories = [
    { label: "All Creations", value: "all" },
    { label: "Appetizers", value: "appetizer" },
    { label: "Artisan Pastas", value: "pasta" },
    { label: "Plates & Entrees", value: "entree" },
    { label: "Dolce & Desserts", value: "dessert" }
  ] as const;

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10 overflow-hidden">
      {/* Sparkle details */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gold-900/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-gold-900/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 sm:mb-24">
          <div className="flex items-center justify-center space-x-2 text-gold-500">
            <span className="text-[11px] tracking-[0.3em] font-sans font-medium uppercase">
              IL MENU ARTIGIANALE
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide">
            Curated Culinary Offerings
          </h2>
          <div className="h-[1px] w-16 bg-gold-500/50 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-white/50 tracking-wider font-light max-w-lg mx-auto uppercase">
            Traditional techniques coupled with pristine ingredients. Prepared fresh daily under Luis Yubi's guidance.
          </p>
        </div>

        {/* Filter Navigation Links */}
        <div id="menu-tabs-container" className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-16 max-w-4xl mx-auto px-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`relative px-5 py-2.5 text-[10px] tracking-[0.2em] font-medium uppercase transition-all duration-300 rounded-none cursor-pointer ${
                activeCategory === cat.value
                  ? 'text-black font-semibold'
                  : 'text-neutral-300 hover:text-gold-500 border border-white/10 hover:border-gold-500/50'
              }`}
            >
              {/* Back background sliding selector */}
              {activeCategory === cat.value && (
                <motion.div
                  layoutId="activeMenuTab"
                  className="absolute inset-0 bg-[#C5A059] z-0"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span id={`span-menu-tab-${cat.value}`} className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Menu Grid Cards */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ 
                  y: -6, 
                  scale: 1.02,
                  boxShadow: "0 12px 35px -10px rgba(197, 160, 89, 0.15), 0 20px 40px rgba(0, 0, 0, 0.7)",
                  borderColor: "rgba(197, 160, 89, 0.4)",
                  backgroundColor: "rgba(12, 12, 12, 0.9)"
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ 
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                  layout: { type: "spring", stiffness: 350, damping: 30 }
                }}
                key={item.id}
                onClick={() => setSelectedItem(item)}
                id={`menu-card-${item.id}`}
                className="group flex flex-col h-full bg-[#080808]/80 border border-white/10 p-5 cursor-pointer transition-shadow transition-colors duration-300"
              >
                {/* Product Image Window - ONLY IF ACTUALLY AVAILABLE */}
                {item.imageUrl && item.imageUrl.trim() !== "" ? (
                  <div className="relative aspect-video w-full overflow-hidden bg-neutral-950 border border-white/10 mb-5">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    {/* Glass tint on hover */}
                    <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/0 transition-colors duration-500" />
                    
                    {/* Floating price capsule */}
                    <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-sm border border-[#C5A059]/20 py-1.5 px-3">
                      <span className="font-serif text-sm font-semibold text-[#C5A059]">
                        ${item.price}
                      </span>
                    </div>

                    {/* Rating or popular ribbon */}
                    {item.popular && (
                      <div className="absolute top-3 left-3 bg-[#C5A059] text-black text-[9px] font-mono font-bold tracking-[0.15em] uppercase py-1 px-2.5 shadow-md flex items-center space-x-1">
                        <Star className="w-2.5 h-2.5 fill-black" />
                        <span>SIGNATURE</span>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Elegant alternative header emblem for image-less typographic fine-dining elegance */
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono tracking-widest text-[#C5A059]/40 uppercase">
                      Classico
                    </span>
                    <Utensils className="w-3.5 h-3.5 text-gold-500/30" />
                  </div>
                )}

                {/* Metadata & Description */}
                <div className="flex flex-col flex-grow">
                  <div className="flex items-baseline justify-between mb-3 border-b border-white/5 pb-2">
                    <h3 className="font-serif text-lg sm:text-xl text-neutral-100 group-hover:text-[#C5A059] transition-colors duration-300 font-medium tracking-wide">
                      {item.name}
                    </h3>
                    <span className="font-serif text-[#C5A059] text-lg font-medium ml-2">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-xs text-white/60 font-sans font-light leading-relaxed tracking-wide flex-grow">
                    {item.description}
                  </p>
                  
                  {/* Quick look link indicator */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono tracking-wider text-white/40 group-hover:text-[#C5A059] transition-colors duration-300">
                    <span>INGREDIENTS CONFIRMED</span>
                    <span>VIEW PLATING &rsaquo;</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Drive Menu Link section */}
        <div className="mt-16 text-center">
          <a
            href="https://drive.google.com/drive/folders/1pfFbnEKb-znBqoJzsbPzCwMDWcDHFjyp?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 px-8 py-4 bg-transparent border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300 font-mono text-[10px] sm:text-xs tracking-widest uppercase cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>View Full Official Menu PDF (Drive)</span>
          </a>
        </div>

      </div>

      {/* Modern Plating Image Dialog modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            id="menu-modal"
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-3xl w-full bg-neutral-950 border border-gold-500/20 rounded-none overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Conditionally show image if it has one */}
              {selectedItem.imageUrl && selectedItem.imageUrl.trim() !== "" ? (
                <div className="relative aspect-video w-full bg-black">
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    id="btn-close-modal"
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 bg-black/60 hover:bg-black/90 text-white w-10 h-10 rounded-full flex items-center justify-center border border-white/10 hover:border-gold-400 transition-colors duration-300 cursor-pointer shadow-lg z-10"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                /* Pure-text modal top bar */
                <div className="relative p-6 sm:p-8 border-b border-white/5 flex items-center justify-between bg-neutral-900/40">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-gold-500 uppercase">
                    TRADITIONAL ITALIAN RECIPE
                  </span>
                  <button
                    id="btn-close-modal-text"
                    onClick={() => setSelectedItem(null)}
                    className="text-neutral-400 hover:text-gold-400 p-2 border border-transparent hover:border-gold-500/20 transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Close details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              {/* Text metadata panel */}
              <div className="p-6 sm:p-8 space-y-4 overflow-y-auto">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {selectedItem.name}
                  </h3>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono text-gold-500 uppercase tracking-widest bg-gold-950/40 border border-gold-500/20 px-3 py-1">
                      {selectedItem.category}
                    </span>
                    <span className="font-serif text-2xl font-bold text-gold-400">
                      ${selectedItem.price}
                    </span>
                  </div>
                </div>

                <p className="text-neutral-300 font-light text-sm sm:text-base leading-relaxed">
                  {selectedItem.description}
                </p>

                {/* Elegant Chef details inside modal */}
                <div className="bg-neutral-900 border border-white/5 p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-mono tracking-wider text-gold-500 uppercase">Chef's Plating Promise</p>
                    <p className="text-xs text-neutral-400 italic">"Garnished elegantly using our signature freshly grated pecorino or micro citrus leaf."</p>
                  </div>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="text-xs font-mono uppercase text-gold-400 border-b border-gold-400 pb-0.5 hover:text-white hover:border-white transition-colors"
                  >
                    Close Plating
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
