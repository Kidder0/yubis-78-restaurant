import { motion } from 'motion/react';
import { Award, Star, Compass, Clipboard } from 'lucide-react';

export default function SignatureSpecial() {
  const signatures = [
    {
      num: "01",
      name: "Polpo alla Griglia",
      subtitle: "The Signature Charred Octopus",
      price: "$24",
      tag: "Chef Special",
      description: "Our legendary Spanish octopus is tenderized in a wild aromatic herb brine, cooked sous-vide for twelve hours, then hand-charred on high-heat open grills. Finished with citrus zest foam, velvet parsnip puree, and drizzled with custom Meyer lemon herb oil.",
      blueprint: [
        { label: "Core Foundation", desc: "Aromatic herb brined Spanish Octopus tenderized over twelve hours." },
        { label: "Precision Thermal", desc: "Cooked sous-vide strictly at 78°C / 172°F to preserve exquisite delicacy." },
        { label: "High-Heat Finish", desc: "Seared over high-heat stone open grills for an earthy, crisp shell." },
        { label: "Plating Element", desc: "Served on velvety parsnip puree with custom Meyer lemon-herb oil infusion." }
      ]
    },
    {
      num: "02",
      name: "Risotto di Mare",
      subtitle: "The Grand Saffron Seafood Medley",
      price: "$36",
      tag: "Guest Favorite",
      description: "Artisanal Italian arborio grain slow-infused with saffron-lobster reduction. Folded beautifully with charred littleneck clams, Atlantic blue-mussels, sweet ring-squid calamari, and topped with wild-caught colossal red prawns.",
      blueprint: [
        { label: "Grain Craft", desc: "Superfine Italian Arborio slow-toasted in sweet bone marrow and butter fat." },
        { label: "Nourishment Bath", desc: "Slowly hydrated with warm saffron-infused wild Canadian lobster broth reduction." },
        { label: "Seafood Infusion", desc: "Steam-opened pristine littleneck clams, wild mussels, and sweet tender calamari rings." },
        { label: "Majestic Crown", desc: "Beautifully finished with iron-seared wild colossal coastal red prawns." }
      ]
    }
  ];

  return (
    <section id="signatures" className="py-24 sm:py-32 bg-[#050505] border-y border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Module Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 sm:mb-28">
          <div className="flex items-center justify-center space-x-2 text-[#C5A059]">
            <span className="text-[11px] tracking-[0.3em] font-mono font-medium uppercase">
              CULINARY HIGH ART
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide">
            Our Signature Creations
          </h2>
          <div className="h-[1px] w-24 bg-[#C5A059]/40 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-neutral-400 tracking-wider font-sans font-light max-w-xl mx-auto uppercase">
            Each creation is a labor of precision, elevating authentic Italian cooking into sensory fine-dining memories.
          </p>
        </div>

        {/* Signature List Layout */}
        <div className="space-y-24 sm:space-y-36">
          {signatures.map((dish, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={dish.num}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Visual Blueprint Column - Staggered Left/Right based on Even-Odd */}
                <div
                  className={`lg:col-span-6 relative ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative aspect-video lg:aspect-[4/3] bg-neutral-950/60 p-6 sm:p-8 border border-[#C5A059]/35 flex flex-col justify-between shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
                  >
                    {/* Inner thin line frame */}
                    <div className="absolute inset-2 sm:inset-3 border border-[#C5A059]/5 pointer-events-none" />

                    {/* Header */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-4 relative z-10">
                      <div className="flex items-center space-x-2">
                        <Compass className="w-4 h-4 text-[#C5A059] opacity-75" />
                        <span className="text-[9px] font-mono tracking-widest text-[#C5A059]/80 uppercase">
                          ASSEMBLY PLATING BLUEPRINT
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-500 uppercase">
                        UNIT-{dish.num}
                      </span>
                    </div>

                    {/* Blueprint Specifications List */}
                    <div className="space-y-4 sm:space-y-5 my-6 relative z-10">
                      {dish.blueprint.map((step, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex items-baseline space-x-2">
                            <span className="text-[9px] font-mono text-[#C5A059] font-medium">
                              [{sIdx + 1}]
                            </span>
                            <span className="text-xs font-serif text-neutral-200 uppercase tracking-wider font-medium">
                              {step.label}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 pl-4 leading-relaxed font-sans font-light">
                            {step.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Footer specifications stamp */}
                    <div className="flex justify-between items-center border-t border-white/5 pt-4 relative z-10 font-mono text-[9px] text-neutral-500">
                      <span>VERIFIED INGREDIENT LIST</span>
                      <span className="text-[#C5A059]/70">78°C INTEGRITY</span>
                    </div>
                  </motion.div>

                  {/* Decorative numeric overlay back */}
                  <div
                    className={`absolute -top-12 sm:-top-16 text-[8rem] sm:text-[11rem] font-serif font-bold text-white/[0.012] tracking-wider pointer-events-none select-none ${
                      isEven ? '-right-4 sm:-right-8' : '-left-4 sm:-left-8'
                    }`}
                  >
                    {dish.num}
                  </div>
                </div>

                {/* Narrative Detail Column */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {/* Category Stamp */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[#C5A059] font-serif italic text-lg mb-1 block">
                      {dish.num}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.25em] text-[#C5A059] uppercase ml-2">
                      {dish.tag}
                    </span>
                  </div>

                  {/* Title & Price Panel */}
                  <div className="space-y-1">
                    <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal hover:text-[#C5A059] transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 italic tracking-wider">
                      {dish.subtitle}
                    </p>
                  </div>

                  <p className="font-sans text-neutral-300 font-light text-sm sm:text-base leading-relaxed">
                    {dish.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-white/10 pt-6 max-w-sm">
                    <div>
                      <p className="text-[10px] font-mono text-neutral-500 tracking-wider">REGULATION PRICE</p>
                      <p className="font-serif text-2xl text-[#C5A059] font-semibold">{dish.price}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
