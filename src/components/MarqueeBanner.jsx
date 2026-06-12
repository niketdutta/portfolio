import React from 'react';

const MarqueeBanner = () => {
  return (
    <section 
      id="marquee-banner"
      className="max-w-7xl mx-auto px-gutter py-24 border-t border-outline-variant overflow-hidden select-none"
    >
      <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
        {/* Double content to ensure seamless loop */}
        <span className="text-display-xl doodle-text opacity-30">AREA</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">CREATIVE</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">PROJECTS</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">PORTFOLIO</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        
        {/* Duplicate */}
        <span className="text-display-xl doodle-text opacity-30">AREA</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">CREATIVE</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">AREA</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
        <span className="text-display-xl doodle-text opacity-30">PORTFOLIO</span>
        <span className="material-symbols-outlined text-6xl text-primary" aria-hidden="true">star</span>
      </div>
    </section>
  );
};

export default MarqueeBanner;
