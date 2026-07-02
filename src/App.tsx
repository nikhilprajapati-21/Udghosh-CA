import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, GraduationCap, Award, 
  DollarSign, Gift, Zap, Users, Shield, Globe 
} from 'lucide-react';
import Header from './components/Header';
import { HolographicGlobe } from './components/HolographicGlobe';
import { Testimonials } from './components/Testimonials';
import { GallerySection } from './components/GallerySection';
import FaqSection from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { PartnersSection } from './components/PartnersSection';
import { Footer } from './components/Footer';
import { ConstellationBackground } from './components/ConstellationBackground';
import ApplicationModal from './components/ApplicationModal';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  
  const responsibilitiesRef = useRef<HTMLDivElement>(null);
  const [respProgress, setRespProgress] = useState(0);
  const [respIndex, setRespIndex] = useState(0);

  useEffect(() => {
    const element = responsibilitiesRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: '+=3200', // 3200px scrollable space for 4 items
        pin: true,
        scrub: 1.0, // 1s smooth easing on scroll update
        anticipatePin: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          setRespProgress(progress);

          // Distribute 4 card phases smoothly across the scroll span
          const numItems = 4;
          const idx = Math.min(numItems - 1, Math.floor(progress * numItems));
          setRespIndex(idx);
        }
      });
    });

    return () => ctx.revert();
  }, []);

  // Monitor scrolling to update active navigation capsule item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'featured', 'gallery', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen relative overflow-x-hidden font-sans" id="app-root">
      {/* Background radial glow for blue visual theme */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[800px] left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <Header onOpenApply={() => setIsApplyOpen(true)} activeSection={activeSection} />

      {/* HERO SECTION */}
      <main className="relative z-10" id="overview">
        <div className="relative w-full overflow-hidden border-b border-blue-500/10 bg-black">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-70 brightness-110 saturate-105 pointer-events-none"
          >
            <source src="https://res.cloudinary.com/dvehpfmnh/video/upload/v1782985336/kling_20260702_VIDEO_create_a_s_4309_0_jfhw8a.mp4" type="video/mp4" />
          </video>
          {/* Elegant overlays for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/15 to-black pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/55 pointer-events-none" />

          <section className="relative z-10 pt-36 pb-20 md:pt-48 md:pb-32 max-w-7xl mx-auto px-6 text-center space-y-10 font-dmsans">
            {/* Main Headline */}
            <div className="space-y-6 max-w-5xl mx-auto">
              <div className="inline-block text-left">
                {/* Badge / Presenter block styled like the image */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex items-center space-x-3 mb-4"
                  id="hero-badge"
                >
                  <img 
                    src="https://res.cloudinary.com/dvehpfmnh/image/upload/v1782994114/Uns-logo_balwhq.png" 
                    alt="Unstop Logo" 
                    className="h-8 md:h-10 w-auto object-contain transition-all duration-300 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-base md:text-2xl italic font-serif text-white/90 tracking-wide font-medium">Presents</span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-black tracking-tight text-white uppercase leading-tight md:leading-[1.05]"
                  id="hero-heading"
                >
                  Campus Ambassador <br />
                  <span className="text-white">Program </span>
                  <span className="text-[#a4c5f9] drop-shadow-[0_0_15px_rgba(164,197,249,0.15)]">Udghosh'26</span>
                </motion.h1>
              </div>

              {/* Pillars list directly below title - enhanced contrast and font size */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm md:text-[15px] font-sans tracking-[0.1em] text-white/95 uppercase font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)] py-1.5"
              >
                <span className="hover:text-blue-400 transition-colors duration-200">Advertise</span>
                <span className="text-white/30 font-light">|</span>
                <span className="hover:text-blue-400 transition-colors duration-200">Organize</span>
                <span className="text-white/30 font-light">|</span>
                <span className="hover:text-blue-400 transition-colors duration-200">Conduct</span>
                <span className="text-white/30 font-light">|</span>
                <span className="hover:text-blue-400 transition-colors duration-200">Coordinate</span>
              </motion.div>
              
              {/* Sub-Headline description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/70 text-sm sm:text-base md:text-lg max-w-[640px] mx-auto leading-relaxed pt-2 font-light font-sans"
                id="hero-subheading"
              >
                Be <span className="text-white font-semibold">CAMPUS AMBASSADOR</span> and represent your college in India's largest sports festival
              </motion.p>
            </div>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
              id="hero-ctas"
            >
              <button
                onClick={() => setIsApplyOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent border border-blue-500/40 text-blue-400 hover:text-white hover:border-blue-400 hover:bg-blue-500/10 px-10 py-4.5 text-xs font-black uppercase tracking-[0.1em] transition active:scale-97 rounded-none shadow-lg shadow-blue-500/5"
                id="hero-apply-btn"
              >
                <span>Register for Ambassador</span>
              </button>
              
              <a
                href="https://chat.whatsapp.com/invite/udghosh26"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-500 text-white px-10 py-4.5 text-xs font-bold tracking-[0.05em] transition hover:from-blue-500 hover:to-blue-400 active:scale-97 rounded-full shadow-[0_0_25px_rgba(37,99,235,0.45)] border-0"
                id="hero-whatsapp-btn"
              >
                <span>Join Us On WhatsApp</span>
              </a>
            </motion.div>
          </section>
        </div>

        {/* CONTAINER FOR SECTIONS AFTER HERO (WITH VIDEO BACKGROUND) */}
        <div className="relative bg-transparent">
          {/* Immersive video plex background loop */}
          <ConstellationBackground />

          {/* WHY BECOME CA? (FEATURED) SECTION */}
          <section 
            className="relative py-24 bg-transparent overflow-hidden" 
            id="featured"
          >
            {/* Subtle blue/purple cosmic radial ambient glow in the center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="relative z-10 max-w-4xl mx-auto px-6">
              <div className="text-center mb-12">
                <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
                  Why Become CA?
                </h2>
              </div>

              <div className="space-y-5">
                {[
                  {
                    title: 'BE A LEADER',
                    desc: "Represent your college as you help organize one of India's largest sports fests."
                  },
                  {
                    title: 'ENHANCE YOUR SKILLS',
                    desc: 'Enhance your communication and managerial skills.'
                  },
                  {
                    title: 'NETWORKING',
                    desc: 'Interact with people from diverse fields across the country to develop your network.'
                  },
                  {
                    title: 'FREE COURSES',
                    desc: 'Top-performing CAs will get access to online courses and a performance-based earning opportunity.'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 md:p-7 rounded-xl border border-white/10 bg-transparent transition-all duration-300 hover:scale-[1.015] hover:border-blue-400/30 text-left"
                  >
                    <p className="text-sm md:text-base text-gray-200 leading-relaxed font-sans">
                      <span className="font-extrabold text-white tracking-wider uppercase mr-2">
                        {item.title}:
                      </span>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* RESPONSIBILITIES SUBSECTION (SCROLL-BOUND ROTATING GLOBE) */}
          <section 
            ref={responsibilitiesRef} 
            className="relative w-full h-screen overflow-hidden bg-transparent" 
            id="responsibilities"
          >
            {/* Subtle blue/purple cosmic radial ambient glow in the center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Pin Container */}
            <div className="h-full w-full flex flex-col justify-center overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 w-full flex flex-col h-full justify-between py-12 md:py-20 z-10 relative">
                {/* Subsection Header */}
                <div className="text-center">
                  <span className="text-[10px] uppercase font-mono tracking-[0.2em] font-extrabold text-blue-400">
                    Roles & Scope
                  </span>
                  <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase mt-1">
                    Responsibilities
                  </h2>
                </div>

                {/* Stacked Centered Layout: Globe on top */}
                <div className="flex flex-col items-center justify-center my-auto w-full max-w-4xl mx-auto">
                  
                  {/* Upper Area: Holographic Globe of images with embedded content */}
                  <div className="w-full flex items-center justify-center relative">
                    <HolographicGlobe scrollProgress={respProgress} activeIndex={respIndex} />
                  </div>

                </div>

                {/* Scroll down tip / indicators */}
                <div className="flex flex-col items-center justify-center space-y-2 mt-auto">
                  <p className="text-[10px] font-mono tracking-widest text-white/30 uppercase animate-pulse">
                    Scroll down to navigate roles
                  </p>
                  <div className="flex space-x-2">
                    {[0, 1, 2, 3].map((idx) => {
                      const isActive = idx === respIndex;
                      return (
                        <div 
                          key={idx}
                          className={`h-1 rounded-full transition-all duration-300 ${
                            isActive ? 'w-8 bg-blue-500' : 'w-2 bg-white/10'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* TESTIMONIALS SECTION */}
          <Testimonials />

          {/* GALLERY SECTION */}
          <GallerySection />

          {/* FAQS SECTION */}
          <FaqSection />

          {/* CONTACT SECTION */}
          <ContactSection />

          {/* PARTNERS SECTION */}
          <PartnersSection />

          {/* BEAUTIFUL FOOTER */}
          <Footer onRegisterClick={() => setIsApplyOpen(true)} />
        </div>
      </main>

      {/* APPLICATION MODAL SLIDE IN */}
      <ApplicationModal isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
    </div>
  );
}
