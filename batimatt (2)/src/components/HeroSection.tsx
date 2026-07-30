import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight, MessageSquare, Instagram, MapPin } from 'lucide-react';
import { BatimattLogo, BatimattText } from './BatimattLogo';

const WHATSAPP_URL = "https://wa.me/2349032223222?text=Hello%20Batimatt%2C%20I%20am%20interested%20in%20your%20finishing%20and%20furnishing%20services.";
const INSTAGRAM_URL = "https://instagram.com/batimatt";

export const HeroSection: React.FC = () => {
  const scrollToCategories = () => {
    const element = document.getElementById('categories-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-6 sm:px-8 lg:px-12 bg-[#FAF9F6] border-b border-[#EAE7E2] text-[#1A1A1A] overflow-hidden"
    >
      {/* Background Architectural Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Batimatt Luxury Interior Finishing"
          className="w-full h-full object-cover object-center filter grayscale"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Identity Column */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-bold"
          >
            <span>Est. 2008</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-[#1A1A1A]">
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              No. 64 Hadejia Road, Kano
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-[1.1] text-[#1A1A1A] italic"
          >
            We finish houses. <br />
            We furnish homes.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base text-[#5C554D] leading-relaxed max-w-xl font-normal"
          >
            Your Trusted Partner In Commercial And Residential Projects. At <strong className="font-bold"><BatimattText /></strong>, we transform spaces into beautiful, functional, and comfortable environments.
          </motion.p>

          {/* Numbered Core Features */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-3 pt-2"
          >
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-[#DED9D1] flex items-center justify-center text-[10px] font-mono text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                01
              </div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#1A1A1A]">
                Interior Finishing & Wall Plastering
              </span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-[#DED9D1] flex items-center justify-center text-[10px] font-mono text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                02
              </div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#1A1A1A]">
                Custom Furniture & Bespoke Woodwork
              </span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-8 h-8 rounded-full border border-[#DED9D1] flex items-center justify-center text-[10px] font-mono text-[#1A1A1A] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                03
              </div>
              <span className="text-xs font-semibold tracking-wider uppercase text-[#1A1A1A]">
                Architectural Lighting & Sanitaries
              </span>
            </div>
          </motion.div>

          {/* Direct Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-[#1A1A1A] hover:bg-[#C5A059] text-white font-semibold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-3 active:scale-95 group shadow-sm"
            >
              <MessageSquare className="w-4 h-4 text-[#C5A059] group-hover:text-white transition-colors" />
              <span>WhatsApp (+234 0903 222 3222)</span>
            </a>

            <button
              onClick={scrollToCategories}
              className="px-8 py-3.5 bg-white border border-[#EAE7E2] hover:bg-[#F3F1ED] text-[#1A1A1A] font-semibold text-xs uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Explore Collections</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Right Feature Card Image Showcase */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-[#F9F8F6] border border-[#EAE7E2] p-6 space-y-4 relative shadow-sm"
          >
            <div className="aspect-[4/3] w-full bg-[#EAE7E2] overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80"
                alt="Batimatt Interior Finishing"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#1A1A1A] text-white px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-semibold">
                Showroom Showcase
              </div>
            </div>

            <div className="pt-3 border-t border-[#EAE7E2] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-[#8C8376]">
                  Location & Showroom
                </span>
                <span className="text-[10px] uppercase font-bold text-[#C5A059]">Kano, Nigeria</span>
              </div>

              <div className="text-xs font-serif italic text-[#1A1A1A] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>No. 64 Hadejia Road, Former MTN Office</span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EAE7E2]/60 text-xs">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif italic font-bold text-[#1A1A1A] hover:text-[#C5A059] flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>+234 0903 222 3222</span>
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase font-bold tracking-wider text-[#1A1A1A] hover:text-[#C5A059] flex items-center gap-1 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>@batimatt</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Down Arrow indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={scrollToCategories}
          className="p-2 border border-[#EAE7E2] bg-white text-[#8C8376] hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-colors"
          aria-label="Scroll down to showcase categories"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

