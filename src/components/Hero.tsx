import { motion } from 'motion/react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface HeroProps {
  onReserveClick: () => void;
}

export default function Hero({ onReserveClick }: HeroProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Immersive Dark Canvas with Real Storefront Backdrop */}
      <div className="absolute inset-0 z-0 bg-neutral-950 select-none pointer-events-none">
        {/* Authentic Storefront Image Background with refined brightness in dark mode */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 contrast-[1.05] brightness-[0.35]"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/p/AF1QipMI-NIwVvrD6BPffkoKnew2wkkGSI1QVNjRPzPe=w1600')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/80" />

        {/* Subtle breathing radial gradient centering warm hospitality */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.08)_0%,transparent_75%)] animate-pulse" style={{ animationDuration: '8s' }} />
        
        {/* Elegant Golden Frame Border lining the inside of the Hero section */}
        <div className="absolute inset-4 sm:inset-8 border border-[#C5A059]/15 pointer-events-none z-10" />
        <div className="absolute inset-5 sm:inset-10 border border-[#C5A059]/5 pointer-events-none z-10" />
      </div>

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center">
        {/* Fine Dining Experience Seal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center space-x-3 text-[#C5A059] mb-8"
        >
          <div className="w-10 h-[1px] bg-[#C5A059]/40"></div>
          <span className="text-[10px] sm:text-[11px] tracking-[0.35em] font-mono text-[#C5A059] uppercase">
            Ristorante Italiano
          </span>
          <div className="w-10 h-[1px] bg-[#C5A059]/40"></div>
        </motion.div>

        {/* Brand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal text-white tracking-wider leading-[1.1] mb-8"
        >
          YUBI’S 78 <br />
          <span className="italic font-light text-[#C5A059] text-4xl sm:text-6xl md:text-7xl block mt-2">
            Fine Italian Cuisine
          </span>
        </motion.h1>

        {/* Elegant Visual Line Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 0.5, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent mb-8"
        />

        {/* Description Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="max-w-2xl text-xs sm:text-sm md:text-base text-neutral-400 font-sans font-light tracking-wide leading-relaxed mb-12"
        >
          An intimate, upscale sanctuary tucked inside Journal Square, Jersey City. Traditional Italian recipes crafted with exceptional ingredients and residential-level hospitality.
        </motion.p>

        {/* Interactive Luxury Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            id="hero-btn-reserve"
            onClick={onReserveClick}
            className="bg-[#C5A059] hover:bg-[#b08b47] text-neutral-950 text-[10px] font-mono font-bold px-10 py-4 tracking-[0.25em] uppercase transition-all duration-355 rounded-none cursor-pointer"
          >
            Reserve Table
          </button>
          
          <button
            id="hero-btn-menu"
            onClick={() => scrollToSection('menu')}
            className="bg-transparent hover:bg-white/5 text-white hover:text-[#C5A059] text-[10px] font-mono font-bold tracking-[0.25em] uppercase px-10 py-4 border border-white/20 hover:border-[#C5A059]/40 transition-all duration-355 rounded-none cursor-pointer"
          >
            Explore Menu
          </button>
        </motion.div>
      </div>

      {/* Floating Call Info Badge on Desktop */}
      <div className="absolute bottom-12 left-12 z-20 hidden xl:block text-left border-l border-[#C5A059]/30 pl-4">
        <p className="text-[10px] font-mono tracking-[0.2em] text-[#C5A059] uppercase">TELEPHONE</p>
        <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="text-xs font-mono text-neutral-400 mt-1.5 block hover:text-[#C5A059] transition-colors">
          {RESTAURANT_INFO.phone}
        </a>
      </div>

      <div className="absolute bottom-12 right-12 z-20 hidden xl:block text-right border-r border-[#C5A059]/30 pr-4">
        <p className="text-[10px] font-mono tracking-[0.2em] text-[#C5A059] uppercase">ADDRESS</p>
        <p className="text-xs font-mono text-neutral-400 mt-1.5 block">
          {RESTAURANT_INFO.addressShort}
        </p>
      </div>

      {/* Animated Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center text-neutral-500 hover:text-[#C5A059] transition-colors duration-300 focus:outline-none cursor-pointer"
          aria-label="Scroll down to story"
        >
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase mb-1.5 opacity-60">
            OUR STORY
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-5 h-5 text-[#C5A059]/60" />
          </motion.div>
        </button>
      </div>
    </section>
  );
}
