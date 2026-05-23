import { RESTAURANT_INFO } from '../data';
import { ArrowUp, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-12 overflow-hidden text-sm relative z-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Core splits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Col 0: Brand details */}
          <div className="space-y-4">
            <div className="flex flex-col items-start">
              <span className="font-serif text-2xl font-normal tracking-widest text-white uppercase italic">
                Yubi's <span className="text-[#C5A059]">78</span>
              </span>
              <span className="text-[9px] tracking-[0.3em] font-mono text-[#C5A059] uppercase -mt-1">
                Ristorante Italiano
              </span>
            </div>
            <p className="text-xs text-white/50 font-light leading-relaxed tracking-wide">
              An intimate fine Italian fine-dining landmark hidden inside the warm heart of Jersey City. Established by Luis Yubi.
            </p>
          </div>

          {/* Col 1: Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white font-medium tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-light text-white/50">
              {['Home', 'Our Story', 'Menu', 'Reviews', 'Contact'].map((lnk) => (
                <li key={lnk} className="hover:text-gold-500 transition-colors duration-300">
                  <a href={`#${lnk.toLowerCase().replace(' ', '') === 'ourstory' ? 'about' : lnk.toLowerCase().replace(' ', '')}`}>
                    &bull;&nbsp;&nbsp;{lnk}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Socials */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white font-medium tracking-wide">
              Follow Our Journey
            </h4>
            <p className="text-xs text-white/50 font-light leading-relaxed mb-4">
              Join us on our digital journals where we share daily platings, wine features, and behind-the-scene kitchen secrets.
            </p>
            <div className="flex items-center space-x-3 text-white/50">
              <a
                href="https://instagram.com"
                className="p-2.5 bg-neutral-900 border border-white/10 hover:border-gold-500/50 hover:text-gold-500 transition-colors rounded-none"
                aria-label="Instagram feed link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                className="p-2.5 bg-neutral-900 border border-white/10 hover:border-gold-500/50 hover:text-gold-500 transition-colors rounded-none"
                aria-label="Facebook feed link"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Direct Address list */}
          <div className="space-y-4 font-light text-xs text-white/50">
            <h4 className="font-serif text-base text-white font-medium tracking-wide">
              Saloon Location
            </h4>
            <p className="leading-relaxed text-white/60">
              {RESTAURANT_INFO.address}
            </p>
            <div className="pt-2">
              <span className="block text-[10px] font-mono text-white/40 uppercase tracking-widest">CALL DIRECTLY</span>
              <a href={`tel:${RESTAURANT_INFO.phoneRaw}`} className="text-sm font-semibold text-[#C5A059] hover:text-white transition-colors duration-300">
                {RESTAURANT_INFO.phone}
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits line */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 font-light text-[11px] text-white/40">
          <p className="tracking-wide">
            &copy; {new Date().getFullYear()} Yubi's 78 Ristorante. Crafted with elegance. All rights reserved.
          </p>

          <div className="flex items-center space-x-3 text-[10px] tracking-[0.2em] uppercase text-white/60">
            <div className="bg-[#C5A059]/10 p-2 rounded-full">
              <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse"></div>
            </div>
            <span>Accepting Tables Tonight</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-white/60 hover:text-[#C5A059] transition-colors group cursor-pointer focus:outline-none"
            aria-label="Scroll back to top"
          >
            <span className="font-mono text-[9px] tracking-widest uppercase">BACK TO SUMMIT</span>
            <span className="p-1.5 border border-white/10 group-hover:border-gold-500/50 transition-colors">
              <ArrowUp className="w-3 h-3 group-hover:translate-y-[-1px] transition-transform" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
