import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  name: string;
  college: string;
  quote: string;
  image: string;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    name: 'Sandeep Dangi',
    college: '(MANIT Bhopal)',
    quote: 'The personal growth and fulfilment are remarkable. As a Campus Ambassador at UDGHOSH, I learned valuable lessons. It felt like a flexible internship. Grateful to be part of this program.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Vardaan',
    college: '(IIT Roorkee)',
    quote: 'I highly recommend the Udghosh CA program to anyone eager to embark on a transformative internship journey. The program stands out for its dedication to participant satisfaction and personal development. I would like to express my sincere appreciation to Udghosh IIT Kanpur for providing me with such an exceptional experience.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Simona Karera',
    college: '(IIPR Bengaluru)',
    quote: 'I am immensely grateful for the opportunity to participate in this program. It has opened doors to wonderful opportunities and enriched my journey. I cherish the invaluable knowledge and unforgettable experiences that I have gained along the way.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Khushi Sharma',
    college: '(IGDTU)',
    quote: 'As a part of the CA program, I took the initiative to encourage students in my campus to participate in Udghosh. Collaborating with incredible individuals, I honed my communication skills and developed my leadership qualities. I am immensely grateful to IIT Kanpur for offering me such an exceptional experience.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300&h=300'
  },
  {
    name: 'Hanu Agarwal',
    college: '(KIET)',
    quote: 'The sports festival at IIT Kanpur was a fantastic experience for me as a Campus Ambassador. Acting as a liaison between the Udghosh team and the students of my campus, I had the opportunity to raise awareness and promote involvement. It provided me with networking opportunities and allowed me to contribute to a prominent event.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300&h=300'
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoScroll = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection('right');
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 3000); // 3 seconds interval
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoScroll]);

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
    startAutoScroll(); // reset timer on manual action
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    startAutoScroll(); // reset timer on manual action
  };

  const activeTestimonial = TESTIMONIALS_DATA[currentIndex];

  // Variants for sliding/fading animation
  const slideVariants = {
    enter: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? -100 : 100,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 }
      }
    })
  };

  return (
    <section 
      className="relative py-24 md:py-32 overflow-hidden bg-transparent"
      id="testimonials"
    >
      {/* Deep cosmic gradient mask over background - highly transparent so the constellation shows through */}
      <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />
      {/* Subtle blue/purple ambient aura light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-[10px] uppercase font-mono tracking-[0.2em] font-extrabold text-cyan-400">
            AMBASSADOR INSIGHTS
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-black text-white tracking-tight uppercase mt-1">
            Testimonials
          </h2>
        </div>

        {/* Carousel Slider Layout */}
        <div className="relative w-full max-w-5xl mx-auto flex items-center justify-between gap-4 md:gap-8 px-2">
          
          {/* Left Navigation Arrow */}
          <button 
            onClick={handlePrev}
            className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-slate-950/20 border border-white/5 text-white/40 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:scale-105 transition-all duration-300 active:scale-95 z-20 cursor-pointer focus:outline-none"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-8 h-8 md:w-10 md:h-10 stroke-[1.5]" />
          </button>

          {/* Testimonial Card Container */}
          <div className="flex-grow overflow-hidden relative min-h-[360px] md:min-h-[280px] w-full flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full flex flex-col md:flex-row items-center gap-6 md:gap-10 p-6 md:p-10 rounded-2xl md:rounded-3xl border border-cyan-500/50 bg-blue-950/80 backdrop-blur-lg shadow-[0_0_35px_rgba(34,211,238,0.35)] relative"
                id={`testimonial-card-${currentIndex}`}
              >
                {/* Profile Photo Area */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.3)] overflow-hidden object-cover relative">
                    <img 
                      src={activeTestimonial.image} 
                      alt={activeTestimonial.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-4 text-center">
                    <h3 className="font-sans text-base md:text-lg font-bold text-white uppercase tracking-tight">
                      {activeTestimonial.name}
                    </h3>
                    <p className="font-mono text-xs md:text-sm text-cyan-400 font-semibold mt-1">
                      {activeTestimonial.college}
                    </p>
                  </div>
                </div>

                {/* Quote details */}
                <div className="flex-grow text-center md:text-left flex items-center justify-center">
                  <p className="text-gray-200 text-sm md:text-base lg:text-lg leading-relaxed font-sans italic max-w-xl">
                    "{activeTestimonial.quote}"
                  </p>
                </div>

                {/* Cybernetic accent indicator line */}
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-cyan-400 rounded-full animate-pulse" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Navigation Arrow */}
          <button 
            onClick={handleNext}
            className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-slate-950/20 border border-white/5 text-white/40 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 hover:scale-105 transition-all duration-300 active:scale-95 z-20 cursor-pointer focus:outline-none"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10 stroke-[1.5]" />
          </button>

        </div>

        {/* Carousel Indicators / Dots */}
        <div className="flex justify-center items-center space-x-2 mt-10 md:mt-12">
          {TESTIMONIALS_DATA.map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 'right' : 'left');
                  setCurrentIndex(idx);
                  startAutoScroll();
                }}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                  isActive ? 'w-8 bg-cyan-400' : 'w-2 bg-white/20 hover:bg-white/45'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
};
