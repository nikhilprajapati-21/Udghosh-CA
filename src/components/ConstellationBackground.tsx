import React from 'react';

export const ConstellationBackground: React.FC = () => {
  return (
    <div 
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 overflow-hidden"
      id="video-background-container"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover opacity-80 select-none"
        src="https://res.cloudinary.com/dvehpfmnh/video/upload/v1783005032/Firefly_all_elements_should_move._create_a_smooth_video_926259_bcmg9e.mp4"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Multi-layered dark space gradients to ensure flawless contrast and high legibility */}
      <div className="absolute inset-0 bg-slate-950/20 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 opacity-70 pointer-events-none" />
    </div>
  );
};

