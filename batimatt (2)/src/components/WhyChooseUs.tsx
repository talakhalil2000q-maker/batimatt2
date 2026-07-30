import React from 'react';
import { motion } from 'motion/react';
import { Gem, Award, Compass, Banknote, HeartHandshake } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      title: 'Quality Materials',
      icon: Gem,
      description: 'We source top-tier Italian marbles, high-density woods, anti-scratch ceramics, and heavy-gauge metals.',
    },
    {
      title: 'Expert Finishing',
      icon: Award,
      description: 'Our certified master craftsmen deliver flawless alignments, precision joints, and durable, pristine finishes.',
    },
    {
      title: 'Custom Designs',
      icon: Compass,
      description: 'Every project is custom-tailored to your architectural floorplans, personal style, and structural specs.',
    },
    {
      title: 'Affordable Luxury',
      icon: Banknote,
      description: 'High-end aesthetic standards delivered with competitive pricing and transparent project budgeting.',
    },
    {
      title: 'Customer Satisfaction',
      icon: HeartHandshake,
      description: 'Dedicated client communication, post-completion support, and guaranteed project timelines from start to finish.',
    },
  ];

  return (
    <section className="py-20 px-6 sm:px-8 lg:px-12 bg-[#FAF9F6] text-[#1A1A1A] border-b border-[#EAE7E2]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-[#C5A059]">
            The Batimatt Distinction
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1A1A1A]">
            Why Choose Us?
          </h2>
          <p className="text-[#5C554D] text-sm sm:text-base leading-relaxed">
            We hold ourselves to uncompromising standards of craftsmanship, materials, and long-term durability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white border border-[#EAE7E2] hover:border-[#1A1A1A] p-6 space-y-3 text-center transition-all hover:-translate-y-1 shadow-sm flex flex-col items-center justify-start group"
              >
                <div className="w-10 h-10 rounded-full border border-[#DED9D1] flex items-center justify-center text-[#1A1A1A] bg-[#FAF9F6] group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors mb-1">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                  <h3 className="text-xs uppercase tracking-widest font-bold text-[#1A1A1A]">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-xs text-[#5C554D] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
