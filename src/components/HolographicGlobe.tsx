import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface HolographicGlobeProps {
  scrollProgress: number; // 0 to 1
  activeIndex: number;
}

export const HolographicGlobe: React.FC<HolographicGlobeProps> = ({
  scrollProgress,
  activeIndex,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  // Monitor resize for mobile/desktop layouts
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Responsibility illustration cards content
  const cards = [
    {
      title: 'Advertise',
      desc: 'Publicize Udghosh and its sponsors in your college by sharing posts and promoting content by becoming a focal point.',
      borderColor: 'border-cyan-500/50 active:border-cyan-400',
      glowColor: 'shadow-[0_0_35px_rgba(34,211,238,0.4)]',
      accentColor: 'text-cyan-400 bg-cyan-500/10',
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="75" r="45" fill="rgba(6, 182, 212, 0.15)" />
          <path d="M70 70 L95 55 L95 95 L70 80 Z" fill="#22D3EE" />
          <path d="M95 55 L135 40 L135 110 L95 95 Z" fill="#67E8F9" />
          <path d="M135 40 C145 40 148 55 148 75 C148 95 145 110 135 110 Z" fill="#06B6D4" />
          <path d="M60 72 H70 V78 H60 Z" fill="#0891B2" />
          <path d="M80 87 L83 110 C84 115 88 115 92 110 L95 95 Z" fill="#22D3EE" />
          <path d="M158 60 C165 67 165 83 158 90" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M168 50 C178 60 178 90 168 100" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: 'Organize',
      desc: 'Organize events, workshops and sessions regarding Udghosh and what it has to offer with assistance from mentors.',
      borderColor: 'border-emerald-500/50 active:border-emerald-400',
      glowColor: 'shadow-[0_0_35px_rgba(16,185,129,0.4)]',
      accentColor: 'text-emerald-400 bg-emerald-500/10',
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="75" r="45" fill="rgba(16, 185, 129, 0.15)" />
          <rect x="75" y="40" width="50" height="70" rx="4" fill="#111827" stroke="#10B981" strokeWidth="2" />
          <rect x="85" y="32" width="30" height="12" rx="3" fill="#374151" />
          <line x1="85" y1="60" x2="115" y2="60" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />
          <line x1="85" y1="75" x2="115" y2="75" stroke="#4B5563" strokeWidth="3" strokeLinecap="round" />
          <path d="M78 57 L82 61 L90 53" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 72 L82 76 L90 68" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="55" r="12" fill="rgba(5, 150, 105, 0.2)" />
          <path d="M140 48 L140 62 M133 55 L147 55" stroke="#10B981" strokeWidth="2" />
        </svg>
      )
    },
    {
      title: 'Conduct',
      desc: 'Help in management of elimination rounds in your college and city to select participants for the main event.',
      borderColor: 'border-amber-500/50 active:border-amber-400',
      glowColor: 'shadow-[0_0_35px_rgba(245,158,11,0.4)]',
      accentColor: 'text-amber-400 bg-amber-500/10',
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="75" r="45" fill="rgba(245, 158, 11, 0.15)" />
          <rect x="70" y="45" width="60" height="60" rx="6" fill="#111827" stroke="#F59E0B" strokeWidth="3" />
          <rect x="70" y="45" width="60" height="15" fill="#D97706" rx="3" />
          <rect x="80" y="38" width="6" height="12" rx="3" fill="#4B5563" />
          <rect x="114" y="38" width="6" height="12" rx="3" fill="#4B5563" />
          <circle cx="85" cy="75" r="4" fill="#3B82F6" />
          <circle cx="100" cy="75" r="4" fill="#10B981" />
          <path d="M85 90 H115" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: 'Coordinate',
      desc: 'Collaborate with the Udghosh team in organising on-ground events and managing local operations in your city.',
      borderColor: 'border-purple-500/50 active:border-purple-400',
      glowColor: 'shadow-[0_0_35px_rgba(139,92,246,0.4)]',
      accentColor: 'text-purple-400 bg-purple-500/10',
      svg: (
        <svg viewBox="0 0 200 150" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="75" r="45" fill="rgba(139, 92, 246, 0.15)" />
          <circle cx="100" cy="55" r="16" fill="#8B5CF6" />
          <circle cx="70" cy="95" r="16" fill="#C084FC" />
          <circle cx="130" cy="95" r="16" fill="#A78BFA" />
          <line x1="85" y1="83" x2="95" y2="70" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="4" />
          <line x1="115" y1="83" x2="105" y2="70" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="4" />
          <line x1="86" y1="95" x2="114" y2="95" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="4" />
        </svg>
      )
    }
  ];

  // 3D positioning radius of images around the globe
  const orbitRadius = isMobile ? 180 : 340;

  // Map 0..1 scroll to 0..270 degree rotation
  const carouselRotationY = -scrollProgress * 270;

  return (
    <div 
      className="relative w-full h-[380px] md:h-[540px] flex items-center justify-center"
      style={{ perspective: '1200px' }}
      id="globe-container"
    >
      {/* 3D Rotating Sphere / Carousel of images */}
      <div
        className="w-full h-full absolute flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateY(${carouselRotationY}deg) rotateX(0deg)`,
          transition: 'none', // Managed smoothly by GSAP ScrollTrigger scrub
        }}
      >
        {cards.map((card, idx) => {
          const cardAngle = idx * 90;
          const relativeAngle = cardAngle + carouselRotationY;
          let diffAngle = relativeAngle % 360;
          if (diffAngle > 180) diffAngle -= 360;
          if (diffAngle < -180) diffAngle += 360;

          const distance = Math.abs(diffAngle);
          // activeFactor is 1.0 when perfectly facing front (0 degrees), and scales down to 0 at 90 degrees or more
          const activeFactor = Math.max(0, 1 - (distance / 90));

          const scale = 0.8 + 0.35 * activeFactor; // ranges from 0.8 to 1.15
          const opacity = 0.15 + 0.85 * activeFactor; // ranges from 0.15 to 1.0
          const zIndex = Math.round(activeFactor * 100);

          const isActive = idx === activeIndex;

          // Align vertical positions perfectly straight for a planar 3D carousel
          const yOffset = 0;

          return (
            <div
              key={idx}
              className="absolute flex flex-col items-center justify-center"
              style={{
                transform: `rotateY(${cardAngle}deg) translateZ(${orbitRadius}px) translateY(${yOffset}px)`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
                width: isMobile ? '230px' : '340px',
                height: isMobile ? '220px' : '290px',
                zIndex: zIndex,
              }}
            >
              {/* The illustration panel styled like a futuristic rounded container */}
              <div
                className={`w-full h-full rounded-2xl md:rounded-3xl p-4 md:p-6 flex flex-col items-center justify-between border relative transition-all duration-300 ${
                  isActive 
                    ? `${card.borderColor} bg-blue-950/80 backdrop-blur-lg ${card.glowColor} border-2`
                    : 'bg-blue-950/45 border-white/10 backdrop-blur-sm'
                }`}
                style={{
                  // Billboarding: counter-rotate each card relative to its cylinder angle so it always flatly faces the viewer (with no vertical tilt)
                  transform: `rotateY(${-cardAngle - carouselRotationY}deg) rotateX(0deg) scale(${scale})`,
                  opacity: opacity,
                  transition: 'border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease', 
                  boxShadow: isActive ? undefined : '0 10px 25px rgba(0,0,0,0.4)',
                }}
              >
                {/* SVG Illustration Container (scaled up slightly) */}
                <div className="w-full h-[40%] flex items-center justify-center overflow-hidden">
                  <div className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
                    {card.svg}
                  </div>
                </div>

                {/* Text content stacked beautifully below */}
                <div className="w-full flex flex-col items-center text-center mt-2 flex-grow justify-center">
                  {/* Label Title */}
                  <div className="text-xs md:text-sm font-black uppercase tracking-widest text-cyan-400 mb-1.5 md:mb-2 font-sans">
                    {card.title}
                  </div>
                  {/* Description content */}
                  <p className="text-[10px] md:text-[13px] leading-relaxed text-gray-300 font-sans max-w-xs line-clamp-4 px-1 md:px-2">
                    {card.desc}
                  </p>
                </div>

                {/* Cybernetic connector line/pulse drawing on active */}
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-cyan-400 rounded-full animate-ping" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
