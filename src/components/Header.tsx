import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data';

interface HeaderProps {
  onOpenApply: () => void;
  activeSection: string;
}


export default function Header({ onOpenApply, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'bg-transparent py-4' : 'bg-transparent py-6'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center group" id="logo-link">
            <img 
              src="https://res.cloudinary.com/dvehpfmnh/image/upload/v1782993964/Udgh-logo_lwu8lu.png" 
              alt="Udghosh Logo" 
              className="h-12 md:h-15 w-auto object-contain transition-all duration-300 group-hover:scale-105 filter drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Centered Navigation Capsule - desktop */}
          <div className="hidden md:block relative p-[1px] rounded-full overflow-hidden" id="desktop-nav-container">
            {/* Animated outer line / running light border effect */}
            <motion.div
              className="absolute -inset-[1px] pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(59,130,246,0) 0%, rgba(59,130,246,0.8) 50%, rgba(59,130,246,0) 100%)',
                backgroundSize: '200% 100%',
              }}
              animate={{
                backgroundPosition: ['-100% 0%', '100% 0%'],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "linear",
              }}
            />
            {/* Soft glowing sweep behind for extra premium depth */}
            <motion.div
              className="absolute -inset-[1px] opacity-40 blur-sm pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(59,130,246,0) 0%, rgba(59,130,246,0.8) 50%, rgba(59,130,246,0) 100%)',
                backgroundSize: '200% 100%',
              }}
              animate={{
                backgroundPosition: ['-100% 0%', '100% 0%'],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
                ease: "linear",
              }}
            />
            <nav className="relative flex items-center bg-black/45 border border-blue-500/10 px-1 py-1 rounded-full shadow-lg shadow-blue-500/5 backdrop-blur-md" id="desktop-nav">
              <ul className="flex items-center space-x-0">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.href.slice(1);
                  const isHovered = hoveredIndex === index;
                  return (
                    <li
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className={`relative z-10 px-6 py-2.5 text-[12px] uppercase tracking-[0.15em] font-bold transition-all duration-300 outline-none block border ${
                          isActive
                            ? 'text-blue-400 font-extrabold bg-blue-500/10 border-blue-500/20 shadow-[inset_0_0_8px_rgba(59,130,246,0.1)] rounded-full'
                            : 'text-white/60 hover:text-white bg-transparent border-transparent rounded-full'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <motion.span
                            layoutId="active-indicator"
                            className="absolute bottom-1 left-5 right-5 h-[2px] bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)] rounded-full"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </a>
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            layoutId="navbar-hover-bg"
                            className="absolute inset-0 bg-blue-500/5 border border-blue-500/20 rounded-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                          />
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Action Button - desktop */}
          <div className="hidden md:block">
            <button
              onClick={onOpenApply}
              className="inline-flex items-center justify-center px-8 py-3.5 text-[12px] uppercase tracking-[0.15em] font-black bg-white/5 hover:bg-blue-500/20 backdrop-blur-md border border-white/10 hover:border-blue-400/50 text-blue-300 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 rounded-full shadow-lg shadow-blue-500/5 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              id="header-apply-btn"
            >
              <span>Register</span>
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-400 hover:text-white p-1 transition"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 right-0 z-30 md:hidden bg-zinc-950 border-b border-blue-500/20 px-6 py-6"
            id="mobile-nav-panel"
          >
            <ul className="space-y-4 mb-6">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`block py-1 text-xs uppercase tracking-[0.1em] font-bold transition ${
                        isActive ? 'text-blue-400 pl-2 border-l-2 border-blue-500' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenApply();
              }}
              className="w-full inline-flex items-center justify-center bg-white/5 hover:bg-blue-500/20 backdrop-blur-md border border-white/10 hover:border-blue-400/50 text-blue-300 hover:text-white py-4 text-[13px] uppercase tracking-[0.15em] font-black transition-all duration-300 hover:scale-105 active:scale-98 rounded-full shadow-lg shadow-blue-500/5 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
              id="mobile-apply-btn"
            >
              <span>Register</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
