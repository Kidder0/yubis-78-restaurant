import { motion } from 'motion/react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data';

interface FloatingActionsProps {
  onReserveClick: () => void;
}

export default function FloatingActions({ onReserveClick }: FloatingActionsProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Phone Direct Action Trigger */}
      <motion.a
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        href={`tel:${RESTAURANT_INFO.phoneRaw}`}
        id="btn-float-phone"
        className="pointer-events-auto flex items-center justify-center bg-[#080808]/90 border border-white/10 text-[#C5A059] p-4 shadow-[0_10px_3px_rgba(0,0,0,0.4)] hover:bg-[#C5A059] hover:text-neutral-950 transition-all duration-300 relative group"
        title="Call Yubi's 78 Now"
      >
        <Phone className="w-5 h-5" />
        <span className="absolute right-14 bg-neutral-950 text-white border border-white/10 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Call (201) 360-0467
        </span>
      </motion.a>

      {/* WhatsApp chat reservation */}
      <motion.a
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.7, duration: 0.5 }}
        href={RESTAURANT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        id="btn-float-whatsapp"
        className="pointer-events-auto flex items-center justify-center bg-[#128C7E] hover:bg-[#25D366] text-white p-4 shadow-[0_10px_3px_rgba(0,0,0,0.4)] transition-all duration-300 relative group animate-pulse-slow"
        title="Inquire on WhatsApp"
      >
        {/* Custom inline-SVG WhatsApp icon to ensure pristine appearance */}
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.805-9.801.001-2.618-1.01-5.07-2.86-6.923C16.359 1.95 13.901 1.272 12.01 1.27c-5.41 0-9.811 4.398-9.815 9.805-.002 1.714.453 3.39 1.316 4.873L2.5 21.582l4.147-1.09a9.747 9.747 0 0 0 0 .162z" />
        </svg>
        <span className="absolute right-14 bg-neutral-950 text-white border border-white/10 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          WhatsApp Chat Reservation
        </span>
      </motion.a>

      {/* Floating Reservation Quick Trigger for mobile screens */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.9, duration: 0.5 }}
        onClick={onReserveClick}
        id="btn-float-reserve"
        className="pointer-events-auto flex lg:hidden items-center justify-center bg-[#C5A059] text-black p-4 shadow-[0_10px_3px_rgba(0,0,0,0.4)] transition-all duration-300 cursor-pointer"
        title="Reserve a Table"
      >
        <Calendar className="w-5 h-5" />
      </motion.button>

    </div>
  );
}
