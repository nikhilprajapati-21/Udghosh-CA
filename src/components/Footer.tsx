import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Twitter, 
  MessageCircle,
  Send,
  CheckCircle2
} from 'lucide-react';

interface FooterProps {
  onRegisterClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRegisterClick }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate interactive submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <footer className="relative bg-transparent pt-24 pb-12 overflow-hidden" id="footer">
      {/* Background stardust particles and radial gradient glow */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-96 bg-blue-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Footer Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16">
          
          {/* Column 1: Brand Logo & CTA (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://res.cloudinary.com/dvehpfmnh/image/upload/v1782993964/Udgh-logo_lwu8lu.png" 
                alt="Udghosh Logo" 
                className="h-16 w-auto object-contain filter drop-shadow-[0_0_12px_rgba(59,130,246,0.4)]"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="space-y-1">
              <h3 className="font-sans text-3xl md:text-4xl font-black text-white tracking-tight uppercase">
                CA Program
              </h3>
              <p className="font-mono text-xs md:text-sm tracking-[0.2em] text-gray-400 font-bold uppercase">
                by UDGHOSH
              </p>
            </div>

            <button
              onClick={onRegisterClick}
              className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:shadow-[0_0_35px_rgba(37,99,235,0.65)] font-bold text-sm tracking-wide transition-all duration-300 active:scale-95 cursor-pointer focus:outline-none"
              id="footer-register-btn"
            >
              Register
            </button>
          </div>

          {/* Vertical Separator for Large Screens */}
          <div className="hidden lg:flex lg:col-span-1 justify-center">
            <div className="h-40 w-[1px] bg-gradient-to-b from-blue-500/10 via-blue-500/20 to-blue-500/10" />
          </div>

          {/* Column 2: CA Navigation Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <h4 className="font-sans text-2xl font-black text-white uppercase tracking-wider relative pb-1">
              CA
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-8 h-0.5 bg-blue-500" />
            </h4>
            <ul className="space-y-4 text-sm font-semibold">
              <li>
                <a href="#overview" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#featured" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                  Featured
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#partners" className="text-gray-400 hover:text-cyan-400 transition-colors duration-200">
                  Sponsors
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: "YOUR OPINION MATTERS" Form (5 cols) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h4 className="font-sans text-xl md:text-2xl font-black text-white uppercase tracking-wide text-center lg:text-left">
              YOUR OPINION MATTERS
            </h4>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="feedback-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Input */}
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 focus:border-cyan-400 focus:outline-none py-2 text-sm text-white placeholder-gray-500 transition-colors duration-300"
                        required
                      />
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                      <input 
                        type="email" 
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent border-b border-white/20 focus:border-cyan-400 focus:outline-none py-2 text-sm text-white placeholder-gray-500 transition-colors duration-300"
                        required
                      />
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="relative">
                    <input 
                      type="text"
                      placeholder="Message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent border-b border-white/20 focus:border-cyan-400 focus:outline-none py-2 text-sm text-white placeholder-gray-500 transition-colors duration-300"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center lg:justify-start pt-2">
                    <button
                      type="submit"
                      className="px-10 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:shadow-[0_0_35px_rgba(37,99,235,0.6)] font-bold text-sm tracking-wide transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit</span>
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  key="feedback-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-cyan-500/20 bg-blue-950/20 backdrop-blur-sm min-h-[180px]"
                >
                  <CheckCircle2 className="w-12 h-12 text-cyan-400 animate-bounce mb-3" />
                  <h5 className="font-sans text-base font-bold text-white uppercase tracking-wide">
                    Thank you for your feedback!
                  </h5>
                  <p className="text-xs text-gray-400 mt-1 max-w-xs">
                    Your opinion matters to us. We will get back to you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Divider before socials and copyright */}
        <div className="w-full h-[1px] bg-white/10 mb-8" />

        {/* Bottom Socials & Copyright Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 w-full">
          
          {/* Brand/Location Label - left aligned on desktop */}
          <div className="hidden md:block text-xs text-gray-500 font-mono tracking-wider font-semibold uppercase text-left">
            Udghosh • IIT Kanpur
          </div>
          
          {/* Social Icons matching exactly - centered */}
          <div className="flex items-center justify-center gap-5">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-all duration-200 hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-500 transition-all duration-200 hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-all duration-200 hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-red-500 transition-all duration-200 hover:scale-110"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-sky-400 transition-all duration-200 hover:scale-110"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="https://whatsapp.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-green-500 transition-all duration-200 hover:scale-110"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright notice */}
          <p className="text-[10px] sm:text-xs text-gray-500 tracking-wide font-sans text-center md:text-right">
            Copyright ©Udghosh'25 Inc. All rights reserved
          </p>

        </div>

      </div>
    </footer>
  );
};
