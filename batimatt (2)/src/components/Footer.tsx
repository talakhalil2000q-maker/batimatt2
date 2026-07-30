import React from 'react';
import { Phone, Instagram, MapPin, ArrowUp, Lock, MessageSquare } from 'lucide-react';
import { BatimattLogo, BatimattText } from './BatimattLogo';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF9F6] border-t border-[#EAE7E2] text-[#5C554D] py-16 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#EAE7E2]">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <BatimattLogo className="h-11" showSubtitle={true} />
            </div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold pt-1">
              WE FINISH HOUSES. WE FURNISH HOMES.
            </p>
            <p className="text-xs text-[#5C554D] leading-relaxed max-w-sm">
              At <BatimattText />, we transform commercial and residential spaces into beautiful, functional, and comfortable environments. Delivering elegance in every detail.
            </p>
          </div>

          {/* Quick Contact */}
          <div className="space-y-3 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-1">
              Contact & Location
            </span>
            <p className="flex items-center gap-2 text-[#5C554D]">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>No. 64 Hadejia Road, Kano</span>
            </p>
            <p className="flex items-center gap-2 text-[#5C554D]">
              <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <a href="tel:+23409032223222" className="hover:text-[#1A1A1A] transition-colors">
                +234 0903 222 3222
              </a>
            </p>
            <p className="flex items-center gap-2 text-[#5C554D]">
              <Instagram className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <a
                href="https://instagram.com/batimatt"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1A1A1A] transition-colors"
              >
                @batimatt
              </a>
            </p>
          </div>

          {/* Admin & Scroll Top */}
          <div className="flex flex-col justify-between items-start md:items-end space-y-4">
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-white hover:bg-[#C5A059] text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Admin Access</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-3 border border-[#EAE7E2] bg-white text-[#1A1A1A] hover:border-[#1A1A1A] transition-all"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-[#8C8376] gap-2">
          <p>© {new Date().getFullYear()} Batimatt. All rights reserved. Commercial & Residential Showcase.</p>
          <p>Powered by Supabase Storage & Database Sync</p>
        </div>
      </div>
    </footer>
  );
};
