import React from 'react';
import { motion } from 'motion/react';

export const PartnersSection: React.FC = () => {
  return (
    <section 
      className="relative py-20 bg-transparent overflow-hidden text-center"
      id="partners"
    >
      {/* Background celestial stars and subtle glow */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase mb-10">
          Our Partners
        </h2>

        {/* Presented by Subtitle */}
        <div className="space-y-4">
          <p className="font-mono text-xs md:text-sm tracking-widest text-gray-400 uppercase font-medium">
            Presented by
          </p>

          {/* Centered White Rounded Logo container matching image exactly */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="inline-flex items-center justify-center bg-white rounded-3xl p-6 shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] transition-shadow duration-300 w-44 h-44 cursor-pointer"
            id="partner-logo-unstop"
          >
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNe6UCdSgrZGEQJs1AJ-phKBjuuv4oO67TvLj-6Jn0NQ&s=10" 
              alt="Unstop Logo"
              className="w-full h-auto object-contain max-h-[100px]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
};
