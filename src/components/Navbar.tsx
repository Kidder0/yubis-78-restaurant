import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface NavbarProps {
  onReserveClick: () => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export default function Navbar({ onReserveClick, isMobileMenuOpen, setIsMobileMenuOpen }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background-scroll on touch/mobile when menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${
        isMobileMenuOpen
          ? 'h-screen bg-[#050505] py-4'
          : isScrolled
            ? 'bg-neutral-950/95 backdrop-blur-md py-4 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-black/40 backdrop-blur-xs py-6 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Branding Logo */}
        <button
          id="btn-nav-logo"
          onClick={() => scrollToSection('hero')}
          className="group flex flex-col items-start text-left cursor-pointer"
        >
          <span className="font-serif text-2xl sm:text-3xl font-medium tracking-[0.1em] text-white group-hover:text-gold-500 transition-all duration-300 uppercase italic">
            Yubi's <span className="text-gold-500 font-normal group-hover:text-white transition-all duration-300">78</span>
          </span>
          <span className="text-[9px] tracking-[0.3em] font-mono text-gold-500 uppercase -mt-1">
            Ristorante Italiano
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div id="nav-desktop-links" className="hidden lg:flex items-center space-x-8">
          {[
            { label: 'Home', id: 'hero' },
            { label: 'Our Story', id: 'about' },
            { label: 'Menu', id: 'menu' },
            { label: 'Gallery', id: 'gallery' },
            { label: 'Reviews', id: 'reviews' },
            { label: 'Contact', id: 'contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-[11px] tracking-[0.2em] uppercase font-sans font-medium text-neutral-300 hover:text-gold-500 transition-colors duration-300 relative py-2 group cursor-pointer"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* Cta Buttons */}
        <div id="nav-actions" className="hidden lg:flex items-center space-x-6">
          <a
            id="nav-phone-link"
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className="flex items-center space-x-2 text-[11px] tracking-[0.2em] uppercase font-mono text-neutral-400 hover:text-gold-500 transition-colors duration-300"
          >
            <Phone className="w-3.5 h-3.5 text-gold-500" />
            <span>{RESTAURANT_INFO.phone}</span>
          </a>
          <button
            id="nav-btn-reserve"
            onClick={onReserveClick}
            className="px-6 py-2.5 border border-gold-500 text-gold-500 text-[10px] uppercase tracking-[0.2em] hover:bg-gold-500 hover:text-black transition-all cursor-pointer bg-transparent"
          >
            Book Table
          </button>
        </div>

        {/* Mobile Menu Buttons */}
        <div className="flex items-center space-x-4 lg:hidden">
          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            className="p-2 text-gold-500 hover:text-gold-400 transition-colors"
          >
            <Phone className="w-5 h-5" />
          </a>
          <button
            id="btn-mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white hover:text-gold-400 transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="nav-mobile-drawer"
        className={`fixed inset-0 bg-[#050505] z-40 transition-all duration-500 ease-in-out lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-between min-h-screen pt-28 pb-12 px-6 text-center overflow-y-auto">
          {/* Main Navigation Links */}
          <div className="flex flex-col space-y-6 my-auto">
            {[
              { label: 'Home', id: 'hero' },
              { label: 'Our Story', id: 'about' },
              { label: 'Menu Showcase', id: 'menu' },
              { label: 'Exclusive Gallery', id: 'gallery' },
              { label: 'Guest Reviews', id: 'reviews' },
              { label: 'Contact Us', id: 'contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-serif text-xl sm:text-2xl tracking-[0.15em] text-neutral-200 hover:text-gold-500 active:text-gold-500 transition-colors cursor-pointer uppercase font-light"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Social / Info Footer Inside Drawer */}
          <div className="w-full max-w-xs flex flex-col items-center space-y-6 mt-8">
            <div className="h-[1px] w-1/3 bg-gold-500/20" />

            <a
              href={`tel:${RESTAURANT_INFO.phoneRaw}`}
              className="flex items-center space-x-3 text-xs tracking-widest font-mono text-neutral-400 hover:text-gold-500 transition-colors duration-300 uppercase"
            >
              <Phone className="w-3.5 h-3.5 text-gold-500" />
              <span>{RESTAURANT_INFO.phone}</span>
            </a>

            <button
              id="mobile-nav-btn-reserve"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onReserveClick();
              }}
              className="w-full bg-[#C5A059] text-black font-sans text-xs font-bold py-4 px-8 tracking-[0.2em] uppercase transition-all duration-300 border border-white/10 shadow-[0_10px_30px_rgba(197,160,89,0.15)] hover:brightness-110 active:scale-98 cursor-pointer rounded-none"
            >
              Reserve Your Table
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
