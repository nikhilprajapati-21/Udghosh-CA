import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const GALLERY_IMAGES = [
  'https://live.staticflickr.com/65535/53013606796_cff66e5fd6_b.jpg',
  'https://live.staticflickr.com/65535/53013607181_f3d378e89d_b.jpg',
  'https://live.staticflickr.com/65535/53013767219_fc90d5f771_b.jpg',
  'https://live.staticflickr.com/65535/53013767734_755035631f_b.jpg'
];

export const GallerySection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection('right');
      setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 3000); // 3 seconds interval
  }, []);

  useEffect(() => {
    startAutoPlay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoPlay]);

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    startAutoPlay(); // restart timer
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    startAutoPlay(); // restart timer
  };

  // Slide Animation Variants
  const slideVariants = {
    enter: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? 120 : -120,
      opacity: 0,
      scale: 0.96
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? -120 : 120,
      opacity: 0,
      scale: 0.96,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    })
  };

  return (
    <section 
      className="relative py-24 md:py-32 bg-transparent overflow-hidden"
      id="gallery"
    >

      {/* Immersive background aesthetics */}
      <div className="absolute inset-0 bg-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-blue-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title Block */}
        <div className="text-center mb-16 md:mb-20 space-y-3">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] font-extrabold text-blue-400">
            VISUAL JOURNEY
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            Gallery
          </h2>
          <p className="text-xs md:text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
            Experience the athletic intensity, vibrant energy, and defining highlights of Udghosh.
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative w-full max-w-4xl mx-auto flex items-center justify-between gap-4 md:gap-8 px-2">
          
          {/* Left Arrow Button */}
          <button 
            onClick={handlePrev}
            className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-slate-950/30 border border-white/5 text-white/40 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:scale-105 transition-all duration-300 active:scale-95 z-20 cursor-pointer focus:outline-none"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-8 h-8 md:w-10 md:h-10 stroke-[1.5]" />
          </button>

          {/* Active Image Container (Styled like Responsibilities Card) */}
          <div className="flex-grow overflow-hidden relative h-[260px] sm:h-[380px] md:h-[480px] w-full">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute inset-0 w-full h-full rounded-2xl md:rounded-3xl border border-cyan-500/50 bg-blue-950/80 backdrop-blur-lg shadow-[0_0_35px_rgba(34,211,238,0.35)] p-2 md:p-3 cursor-pointer group overflow-hidden"
                id={`gallery-slide-${currentIndex}`}
              >
                {/* Image element */}
                <div className="w-full h-full rounded-xl md:rounded-2xl overflow-hidden relative">
                  <img 
                    src={GALLERY_IMAGES[currentIndex]} 
                    alt={`Udghosh Moment ${currentIndex + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out filter brightness-95 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay vignette */}
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-colors duration-300" />
                </div>

                {/* Enlarge Trigger Icon on Hover */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-md p-2.5 rounded-full border border-white/10 text-cyan-400">
                  <Maximize2 className="w-5 h-5" />
                </div>

                {/* Corner Cyber HUD Accents */}
                <div className="absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2 border-cyan-400/60 pointer-events-none" />
                <div className="absolute bottom-5 right-5 w-5 h-5 border-b-2 border-r-2 border-cyan-400/60 pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Arrow Button */}
          <button 
            onClick={handleNext}
            className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-slate-950/30 border border-white/5 text-white/40 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:scale-105 transition-all duration-300 active:scale-95 z-20 cursor-pointer focus:outline-none"
            aria-label="Next Image"
          >
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10 stroke-[1.5]" />
          </button>

        </div>

        {/* Slide Indicators / Dots */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          {GALLERY_IMAGES.map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 'right' : 'left');
                  setCurrentIndex(idx);
                  startAutoPlay();
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                  isActive ? 'w-8 bg-cyan-400' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-md p-4 md:p-8 select-none"
            id="gallery-lightbox"
          >
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/15 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer z-55"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full max-h-[85vh] relative"
            >
              <div className="border border-cyan-500/35 rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.25)] bg-black/65">
                <img 
                  src={GALLERY_IMAGES[currentIndex]} 
                  alt="Udghosh Moment Zoomed"
                  className="max-w-full max-h-[75vh] object-contain mx-auto rounded-2xl md:rounded-3xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
