import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureSpecial from './components/SignatureSpecial';
import MenuShowcase from './components/MenuShowcase';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import ReservationForm from './components/ReservationForm';
import ContactMap from './components/ContactMap';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { SEORestaurantSchema } from '../src/data';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Inject Restaurant SEO Schema in Header on mount
  useEffect(() => {
    const scriptId = 'restaurant-seo-schema';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.setAttribute('type', 'application/ld+json');
      script.innerHTML = JSON.stringify(SEORestaurantSchema);
      document.head.appendChild(script);
    }
    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, []);

  // Smooth scroll helper to jump dynamically to the reservation section
  const handleReserveClick = () => {
    const reserveSection = document.getElementById('reserve');
    if (reserveSection) {
      const offset = 80; // Heights matching Navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = reserveSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#f7f6f5] font-sans antialiased overflow-x-hidden select-none">
      
      {/* Absolute top elegant line indicator */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600 z-[60]" />

      {/* Primary Navigation */}
      <Navbar 
        onReserveClick={handleReserveClick} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Structural Scaffolds */}
      <main id="main-content-flow">
        
        {/* Full-Screen Storytelling Hero */}
        <Hero onReserveClick={handleReserveClick} />

        {/* Editorial Brand Story section */}
        <About />

        {/* Big Culinary Specials */}
        <SignatureSpecial />

        {/* Filterable Menu Showcase */}
        <MenuShowcase />

        {/* Guest Photo Gallery Chronicles */}
        <Gallery />

        {/* Autoplay Testimonials Slider */}
        <Testimonials />

        {/* Responsive Table Booking Engine */}
        <ReservationForm />

        {/* Map Coordinates & Directions */}
        <ContactMap />

      </main>

      {/* Styled Footer */}
      <Footer />

      {/* High-Contrast Floating Calling Indicators */}
      {!isMobileMenuOpen && <FloatingActions onReserveClick={handleReserveClick} />}

    </div>
  );
}
