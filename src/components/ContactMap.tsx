import { MapPin, Phone, Mail, Instagram, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function ContactMap() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#050505] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Module title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20 sm:mb-28">
          <div className="flex items-center justify-center space-x-2 text-gold-500">
            <span className="text-[11px] tracking-[0.3em] font-sans font-medium uppercase">
              RECONDITE REVENUE
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide">
            Hours & Directions
          </h2>
          <div className="h-[1px] w-16 bg-gold-500/50 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-white/50 tracking-wider font-light max-w-lg mx-auto uppercase">
            Located elegantly along Newark Avenue in Jersey City. Complete with dedicated neighborhood transport and street lines.
          </p>
        </div>

        {/* Structural splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-stretch">
          
          {/* Card list details column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            {/* Hour Schedule box */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-white font-normal border-b border-white/10 pb-3">
                Business Hours
              </h3>
              <ul className="space-y-4 font-mono text-sm">
                {RESTAURANT_INFO.hours.map((h, i) => (
                  <li key={i} className="flex justify-between items-baseline border-b border-dashed border-white/10 pb-2">
                    <span className="text-neutral-300 font-light tracking-wide">{h.days}</span>
                    <span className={h.time === 'Closed' ? 'text-rose-500 font-medium' : 'text-[#C5A059] font-medium'}>
                      {h.time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct correspondences detail list */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl text-white font-normal border-b border-white/10 pb-3">
                The Office & Saloon
              </h3>
              
              <div className="space-y-5 text-sm font-sans font-light">
                {/* Pin */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-neutral-900 border border-white/10 text-[#C5A059] mt-1">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-white/40 tracking-widest uppercase">STREET</span>
                    <a
                      href="https://maps.google.com/?daddr=40.7321552,-74.0568251"
                      className="text-neutral-200 mt-1 block hover:text-[#C5A059] transition-colors tracking-wide leading-relaxed"
                    >
                      {RESTAURANT_INFO.address}
                    </a>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-neutral-900 border border-white/10 text-[#C5A059] mt-1">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-white/40 tracking-widest uppercase">TELEPHONE</span>
                    <a
                      href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                      className="text-neutral-200 mt-1 block hover:text-[#C5A059] transition-colors tracking-widest font-mono text-base font-semibold"
                    >
                      {RESTAURANT_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* Email correspondence */}
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-neutral-900 border border-white/10 text-[#C5A059] mt-1">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-white/40 tracking-widest uppercase">CORRESPONDENCES</span>
                    <a
                      href={`mailto:${RESTAURANT_INFO.email}`}
                      className="text-neutral-200 mt-1 block hover:text-[#C5A059] transition-colors tracking-wide"
                    >
                      {RESTAURANT_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Frame Embed Column */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] relative">
            <div className="w-full h-full bg-[#050505] border border-white/10 shadow-2xl relative overflow-hidden group">
              {/* Actual Map frame */}
              <iframe
                title="Google Maps Location for Yubi's 78 Restaurant"
                src={RESTAURANT_INFO.mapsEmbedUrl}
                className="w-full h-full border-0 filter invert-[90%] hue-rotate-[180deg] brightness-[88%] contrast-[105%]"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Float address bar */}
              <div className="absolute bottom-5 left-5 right-5 bg-[#050505]/95 backdrop-blur-md border border-white/10 p-4 flex items-center justify-between shadow-lg">
                <div className="space-y-1 max-w-[65%]">
                  <p className="text-[10px] font-mono text-[#C5A059] tracking-widest uppercase">DIRECTIONS</p>
                  <p className="text-xs text-neutral-300 font-light truncate leading-relaxed">
                    {RESTAURANT_INFO.addressShort}
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?daddr=40.7321552,-74.0568251"
                  className="bg-[#C5A059] text-black text-[10px] font-mono font-bold tracking-widest uppercase py-2.5 px-4 block hover:opacity-90 transition-all duration-300"
                >
                  NAVIGATE
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
