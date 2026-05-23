import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  // Autoplay carousel slides
  useEffect(() => {
    const timer = setInterval(() => {
      nextTestimonial();
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#050505] border-t border-white/10 overflow-hidden relative">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-900/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="flex items-center justify-center space-x-2 text-gold-500">
            <span className="text-[11px] tracking-[0.3em] font-sans font-medium uppercase">
              REVERED VOICES
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide">
            Guest Testimonials
          </h2>
          <div className="h-[1px] w-20 bg-gold-500/50 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-white/50 tracking-wider font-light max-w-lg mx-auto uppercase">
            Read direct experiences left by local patrons and loyal neighborhood advocates of Yubi's 78.
          </p>
        </div>

        {/* Carousel Window */}
        <div className="relative min-h-[350px] flex items-center justify-center bg-[#080808]/40 border border-white/10 p-8 sm:p-14 shadow-lg">
          
          {/* Giant decorative quotation mark */}
          <div className="absolute top-6 left-6 text-[#C5A059]/10 pointer-events-none">
            <Quote className="w-14 sm:w-20 h-14 sm:h-20 fill-[#C5A059]/10 text-transparent" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-6 max-w-3xl"
            >
              {/* Star Panel */}
              <div className="flex items-center justify-center space-x-1">
                {Array.from({ length: REVIEWS[activeIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-[#C5A059] text-[#C5A059]" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="font-serif text-lg sm:text-xl md:text-2xl font-light leading-relaxed italic text-neutral-200">
                "{REVIEWS[activeIdx].text}"
              </blockquote>

              {/* Profile Monogram Credentials */}
              <div className="flex items-center justify-center space-x-3 pt-4">
                <div className="w-10 h-10 bg-[#C5A059] rounded-full flex items-center justify-center font-serif text-sm font-semibold text-neutral-950 shadow-md">
                  {REVIEWS[activeIdx].avatarLetter}
                </div>
                <div className="text-left">
                  <cite className="not-italic text-sm font-semibold text-white tracking-wide block">
                    {REVIEWS[activeIdx].author}
                  </cite>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A059]/80">
                    Verified Google Review &bull; {REVIEWS[activeIdx].date}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="absolute inset-y-0 left-2 sm:-left-3 lg:left-2 flex items-center">
            <button
              onClick={prevTestimonial}
              className="p-2 bg-neutral-900 border border-white/10 hover:border-[#C5A059] text-neutral-400 hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus:outline-none"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 h-5" />
            </button>
          </div>

          <div className="absolute inset-y-0 right-2 sm:-right-3 lg:right-2 flex items-center">
            <button
              onClick={nextTestimonial}
              className="p-2 bg-neutral-900 border border-white/10 hover:border-[#C5A059] text-neutral-400 hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus:outline-none"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Dot Indicators */}
        <div id="carousel-dots" className="flex justify-center space-x-3 mt-8">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`h-1 transition-all duration-300 rounded-none cursor-pointer ${
                activeIdx === i ? 'w-8 bg-[#C5A059]' : 'w-2 bg-neutral-800 hover:bg-neutral-600'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
