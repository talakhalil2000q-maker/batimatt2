import React from 'react';
import { motion } from 'motion/react';
import {
  Paintbrush,
  Sun,
  Armchair,
  Lightbulb,
  DoorOpen,
  Sparkles,
  Layers,
} from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const services = [
    {
      title: 'Interior Finishing',
      icon: Paintbrush,
      description: 'Precision wall plastering, acoustic paneling, suspended ceilings, and architectural paint & marble rendering.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Curtains & Blinds',
      icon: Sun,
      description: 'Custom motorized drapes, blackout roller blinds, sheer fabrics, and luxury acoustic velvet window treatments.',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Custom Furniture',
      icon: Armchair,
      description: 'Tailored sofas, dining tables, lounge chairs, restaurant booths, and bespoke headboards built to specification.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Lighting Solutions',
      icon: Lightbulb,
      description: 'Magnetic track lights, recessed COB spotlights, architectural ambient LED strips, and designer chandeliers.',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Doors & Cabinets',
      icon: DoorOpen,
      description: 'Solid teak pivot doors, flush interior wooden doors, fitted luxury kitchens, and executive wardrobes.',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    },
    {
      title: 'Decor & Accessories',
      icon: Sparkles,
      description: 'Curated wall art, decorative metallic panels, hardware pulls, statement mirrors, and luxury accents.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
    },
  ];

  return (
    <section id="services-section" className="py-20 px-6 sm:px-8 lg:px-12 bg-[#F9F8F6] border-b border-[#EAE7E2]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#C5A059]">
            Comprehensive Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A]">
            Our Core Services
          </h2>
          <p className="text-[#5C554D] text-sm sm:text-base leading-relaxed">
            From initial structural finishing to bespoke interior furnishing, Batimatt handles every aspect of your commercial and residential space.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-white border border-[#EAE7E2] hover:border-[#1A1A1A] p-6 space-y-4 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                {/* Background image preview on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover filter grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 border border-[#DED9D1] flex items-center justify-center text-[#1A1A1A] bg-[#FAF9F6] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-[#8C8376]">0{index + 1}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-serif italic text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#5C554D] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
