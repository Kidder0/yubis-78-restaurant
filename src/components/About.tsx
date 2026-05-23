import { motion } from 'motion/react';
import { Star, ShieldAlert } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

export default function About() {
  const features = [
    {
      title: "Artisanal Paste",
      desc: "Our pasta is prepared with respect to tradition using organic wheat and pasture-raised eggs."
    },
    {
      title: "Intimate Ambiance",
      desc: "Warm glowing lights, deep golden-velvet seating, and curated soundscapes optimal for dates."
    },
    {
      title: "Quality Over Volume",
      desc: "Under Luis Yubi's direction, we procure small batches of peak-season seafood and choice prime cuts."
    }
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#080808] border-b border-white/10 overflow-hidden">
      {/* Decorative background vectors or glow spots */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-900/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold-900/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Storytelling & Editorial Text */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-[1px] bg-gold-500"></div>
                <span className="text-[11px] uppercase tracking-[0.3em] text-gold-500 font-medium font-sans">
                  The Culinary Philosophy
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide leading-tight">
                Where Italian Heritage Meets <br />
                <span className="font-light italic text-gold-500">Journal Square</span> Elegance
              </h2>
            </div>

            <div className="space-y-6 text-white/70 font-light text-sm sm:text-base leading-relaxed">
              <p>
                Founded by <span className="text-gold-500 font-medium">{RESTAURANT_INFO.founded}</span>, Yubi’s 78 represents a lifelong devotion to culinary honesty. Positioned elegantly along Newark Avenue, we seek to strip away the clinical nature of modern dining and return to what matters: absolute freshness, warm residential-level hospitality, and flavor profiles that linger.
              </p>
              <p>
                Whether celebrating milestones or exploring our signature hand-charred octopus and slow-infused saffron risottos, our guests are embraced by an atmosphere that feels both entirely exclusive and intimately personal.
              </p>
            </div>

            {/* Premium features checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
              {features.map((f, i) => (
                <div key={i} className="space-y-2 border-r border-white/10 last:border-0 pr-4">
                  <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Feature 0{i + 1}</h4>
                  <h3 className="font-serif text-base text-gold-500 tracking-wide font-medium">
                    {f.title}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Typographic Fine-Dining Placard */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] w-full bg-neutral-950/40 border border-[#C5A059]/20 p-8 sm:p-10 overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
            >
              {/* Background elegant monogram */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[18rem] font-serif font-black text-white/[0.015] select-none pointer-events-none">
                Y
              </div>

              {/* Inside thin double borders */}
              <div className="absolute inset-3 border border-[#C5A059]/5 pointer-events-none" />

              {/* Top Meta Details of the space */}
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-[#C5A059]">
                    CERTIFIED PARCEL
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                    <span className="font-mono text-xs text-white">4.8</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-normal text-white">
                    Ristorante Yubi's 78
                  </h3>
                  <p className="text-[11px] font-mono text-[#C5A059]/80 uppercase tracking-widest leading-relaxed">
                    578 Newark Avenue <br />
                    Jersey City, NJ 07306
                  </p>
                </div>
              </div>

              {/* Mid section: Curated quote divider */}
              <div className="relative z-10 border-l border-[#C5A059]/30 pl-4 py-2 my-6">
                <p className="font-serif italic text-base text-neutral-300 leading-relaxed font-light">
                  "Each recipe is a strict devotion to authenticity, crafted with house hands by the Yubi family."
                </p>
                <span className="text-[9px] font-mono tracking-widest text-neutral-500 uppercase mt-2 block">
                  — LUIS YUBI, EXECUTIVE CHEF
                </span>
              </div>

              {/* Bottom section: Hours snippet & Coordinates */}
              <div className="space-y-4 pt-4 border-t border-white/5 relative z-10 font-mono text-[10px]">
                <div className="flex justify-between items-center text-neutral-400">
                  <span>LATITUDE</span>
                  <span className="text-white">40.7322° N</span>
                </div>
                <div className="flex justify-between items-center text-neutral-400">
                  <span>LONGITUDE</span>
                  <span className="text-white">74.0568° W</span>
                </div>
                <div className="flex justify-between items-center text-neutral-400">
                  <span>STATED PRICE</span>
                  <span className="text-[#C5A059] font-semibold">$$$ MODERATE</span>
                </div>
              </div>

            </motion.div>

            {/* Behind Background Frame Accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b border-l border-[#C5A059]/10 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
