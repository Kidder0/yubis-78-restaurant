import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, CheckCircle2, Phone, Smile, Mail } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState<Reservation>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '18:00',
    guests: 2,
    specialRequests: ''
  });

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [confCode, setConfCode] = useState('');

  // Pre-configured elegant evening timeslots
  const timeSlots = [
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", 
    "6:30 PM", "7:00 PM", "7:35 PM", "8:00 PM", "8:30 PM", 
    "9:00 PM", "9:30 PM"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 2 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) return;

    setLoading(true);

    // Simulate luxury API response / validation delay
    setTimeout(() => {
      setLoading(false);
      // Generate a sophisticated custom confirmation code
      const randDigits = Math.floor(1000 + Math.random() * 9000);
      setConfCode(`YUBI-78-${randDigits}`);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="reserve" className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10">
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Underlay subtle warm golden glow */}
        <div className="w-full h-full bg-[radial-gradient(ellipse_at_bottom,rgba(197,160,89,0.06)_0%,transparent_70%)] opacity-100" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Module Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16 sm:mb-20">
          <div className="flex items-center justify-center space-x-2 text-gold-500">
            <span className="text-[11px] tracking-[0.3em] font-sans font-medium uppercase">
              PRENOTAZIONE TAVOLI
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-white tracking-wide">
            Secure Your Table
          </h2>
          <div className="h-[1px] w-16 bg-gold-500/50 mx-auto mt-4" />
          <p className="text-xs sm:text-sm text-white/50 tracking-wider font-light max-w-lg mx-auto uppercase">
            Bookings are open 30 days in advance. Recommended to book dinners on Friday and Saturday at least 3 days prior.
          </p>
        </div>

        {/* Success / Form Transition Switch */}
        <div className="bg-[#080808]/90 backdrop-blur-md border border-white/10 p-8 sm:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.95)] max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6 sm:space-y-8"
              >
                {/* Visual Gold Frame layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      FUll NAME *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Luis Yubi"
                        className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      PHONE NUMBER *
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="(201) 360-0467"
                        className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2 col-span-1 sm:col-span-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      EMAIL ADDRESS *
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="reservations@yubis78.com"
                        className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      RESERVATION DATE *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Time Input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      DINING TIME *
                    </label>
                    <div className="relative">
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white focus:outline-none transition-colors duration-300"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot} className="bg-[#050505] text-white">
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guest count */}
                  <div className="space-y-2 col-span-1 sm:col-span-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      NUMBER OF GUESTS *
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, guests: num }))}
                          className={`py-3 text-[10px] font-mono uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                            formData.guests === num
                              ? 'bg-[#C5A059] text-black font-bold'
                              : 'bg-transparent text-neutral-300 border border-white/10 hover:border-[#C5A059]'
                          }`}
                        >
                          {num === 6 ? '6+' : num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes input */}
                  <div className="space-y-2 col-span-1 sm:col-span-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#C5A059] uppercase">
                      DIETARY PREFERENCES / SPECIAL REQUESTS
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      rows={3}
                      placeholder="E.g., high chair for infant, celebrating birthday, shellfish allergy, window table requested..."
                      className="w-full bg-transparent border border-white/20 px-4 py-3 text-xs focus:border-[#C5A059] outline-none text-white placeholder-neutral-600 focus:outline-none transition-colors duration-300 resize-none"
                    />
                  </div>
                </div>

                {/* Submit Cta button */}
                <div className="pt-4 text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-[#C5A059] text-black text-[10px] font-bold uppercase tracking-[0.2em] hover:brightness-110 cursor-pointer rounded-none transition-all"
                  >
                    {loading ? "Authenticating Request..." : "Check Availability"}
                  </button>
                </div>
              </motion.form>
            ) : (
              // EXQUISITE CONFIRMATION VOUCHER
              <motion.div
                key="booking-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-8 py-4 px-2"
              >
                <div className="inline-flex p-3 bg-gold-950/40 border border-gold-500/30 text-gold-400 mb-2">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                
                <div className="space-y-3">
                  <span className="text-[10px] font-mono tracking-[0.3em] text-gold-500 uppercase block">
                    BOOKING CONFIRMED &bull; WELCOME
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal">
                    Reservations Secured
                  </h3>
                  <p className="text-sm text-neutral-400 font-light max-w-md mx-auto">
                    We look forward to treating you to fine Italian cooking. A confirmation voucher has been sent to <span className="text-white font-normal">{formData.email}</span>.
                  </p>
                </div>

                {/* Elegant Ticket Divider */}
                <div className="h-[1px] w-full border-b border-dashed border-white/10 my-6" />

                {/* Ticket Details summary */}
                <div className="grid grid-cols-2 gap-y-6 gap-x-4 bg-neutral-950 border border-white/5 p-6 text-left max-w-md mx-auto">
                  <div>
                    <span className="block text-[9px] font-mono text-neutral-500 tracking-wider uppercase">GUEST</span>
                    <span className="text-sm font-serif text-gold-400">{formData.name}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-neutral-500 tracking-wider uppercase">GUESTS AT TAB</span>
                    <span className="text-sm font-serif text-gold-400">{formData.guests} Persons</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-neutral-500 tracking-wider uppercase">ARRIVALS</span>
                    <span className="text-sm font-mono text-neutral-300">{formData.date}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-neutral-500 tracking-wider uppercase">TIME SCHEDULE</span>
                    <span className="text-sm font-mono text-neutral-300">{formData.time}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-white/5">
                    <span className="block text-[9px] font-mono text-neutral-500 tracking-wider uppercase">AUTHENTICATION VOUCHER</span>
                    <span className="text-base font-mono font-bold tracking-wider text-white select-all">{confCode}</span>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        date: '',
                        time: '18:00',
                        guests: 2,
                        specialRequests: ''
                      });
                      setIsSuccess(false);
                    }}
                    className="text-xs font-mono tracking-wider text-neutral-400 hover:text-gold-400 transition-colors border-b border-neutral-600 hover:border-gold-400 uppercase pb-0.5 cursor-pointer"
                  >
                    Book another dates
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
