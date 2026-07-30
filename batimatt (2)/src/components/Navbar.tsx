import React, { useState, useEffect } from 'react';
import { Phone, Instagram, Lock, Menu, X, Layers, MessageSquare, MapPin } from 'lucide-react';
import { BatimattLogo, BatimattText } from './BatimattLogo';

interface NavbarProps {
  onOpenAdmin: () => void;
  isConnectedToSupabase: boolean;
}

const WHATSAPP_URL = "https://wa.me/2349032223222?text=Hello%20Batimatt%2C%20I%20am%20interested%20in%20your%20finishing%20and%20furnishing%20services.";
const INSTAGRAM_URL = "https://instagram.com/batimatt";

export const Navbar: React.FC<NavbarProps> = ({ onOpenAdmin, isConnectedToSupabase }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="top-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#EAE7E2] py-3.5 shadow-sm'
          : 'bg-[#FAF9F6] border-b border-[#EAE7E2] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group text-left focus:outline-none"
          title="BATIMATT House Finishing"
        >
          <BatimattLogo className="h-10 sm:h-11" showSubtitle={true} />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8C8376]">
          <button
            onClick={() => scrollToSection('hero-section')}
            className="hover:text-[#1A1A1A] transition-colors py-1 relative group"
          >
            Introduction
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#1A1A1A] group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('services-section')}
            className="hover:text-[#1A1A1A] transition-colors py-1 relative group"
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#1A1A1A] group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('categories-section')}
            className="hover:text-[#1A1A1A] transition-colors py-1 relative group text-[#1A1A1A] font-bold flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-[#C5A059]" />
            Categories Showcase
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#1A1A1A] group-hover:w-full transition-all duration-300" />
          </button>
        </nav>

        {/* Right Actions: Location, Instagram, WhatsApp, Admin */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Location Badge */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 border border-[#EAE7E2] text-[10px] font-semibold uppercase tracking-wider text-[#8C8376]">
            <MapPin className="w-3 h-3 text-[#C5A059]" />
            <span>Hadejia Rd, Kano</span>
          </div>

          {/* Instagram Link */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 border border-[#EAE7E2] text-xs font-semibold text-[#5C554D] hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition-all"
            title="Follow us on Instagram"
          >
            <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="text-[11px] uppercase tracking-wider">@batimatt</span>
          </a>

          {/* Direct WhatsApp Action */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] hover:bg-[#C5A059] text-white transition-colors text-[11px] uppercase tracking-[0.15em] font-semibold active:scale-95"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>WhatsApp Us</span>
          </a>

          {/* Admin Portal Button */}
          <button
            id="open-admin-btn"
            onClick={onOpenAdmin}
            className="p-2 border border-[#EAE7E2] bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors text-xs active:scale-95"
            title="Admin Login"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 sm:hidden">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-[#1A1A1A] text-white text-xs font-semibold flex items-center gap-1.5 uppercase tracking-wider"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#EAE7E2] px-6 pt-3 pb-6 mt-3 space-y-3">
          <button
            onClick={() => scrollToSection('hero-section')}
            className="block w-full text-left py-2 px-3 text-xs uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#F3F1ED]"
          >
            Introduction
          </button>
          <button
            onClick={() => scrollToSection('services-section')}
            className="block w-full text-left py-2 px-3 text-xs uppercase tracking-widest font-semibold text-[#1A1A1A] hover:bg-[#F3F1ED]"
          >
            Our Services
          </button>
          <button
            onClick={() => scrollToSection('categories-section')}
            className="block w-full text-left py-2 px-3 text-xs uppercase tracking-widest font-bold text-[#C5A059] hover:bg-[#F3F1ED] flex items-center gap-2"
          >
            <Layers className="w-4 h-4" />
            Categories Showcase
          </button>

          <div className="pt-3 border-t border-[#EAE7E2] flex flex-col gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#1A1A1A] text-white text-xs font-semibold tracking-widest uppercase"
            >
              <MessageSquare className="w-4 h-4 text-[#C5A059]" />
              WhatsApp (+234 0903 222 3222)
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2 border border-[#EAE7E2] text-[#1A1A1A] text-xs font-semibold tracking-widest uppercase"
            >
              <Instagram className="w-4 h-4 text-[#C5A059]" />
              Instagram @batimatt
            </a>
            <div className="flex items-center justify-center gap-2 px-4 py-2 text-[10px] uppercase font-bold tracking-widest text-[#8C8376]">
              <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
              No. 64 Hadejia Road, Kano
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-[#8C8376] hover:text-[#1A1A1A]"
            >
              <Lock className="w-3.5 h-3.5" />
              Admin Portal Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

