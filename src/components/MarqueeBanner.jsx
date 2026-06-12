import React from "react";

const MarqueeBanner = () => {
  return (
    <section
      id="marquee-banner"
      className="max-w-7xl mx-auto px-gutter py-24 border-t border-outline-variant overflow-hidden select-none"
    >
      <div className="flex items-center gap-8 animate-marquee whitespace-nowrap">
        {/* First Set */}

        <span className="text-display-xl doodle-text opacity-30">
          CODE
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          BUILD
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          LEARN
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          SHIP
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          REPEAT
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        {/* Duplicate Set For Seamless Loop */}

        <span className="text-display-xl doodle-text opacity-30">
          CODE
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          BUILD
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          LEARN
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          SHIP
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>

        <span className="text-display-xl doodle-text opacity-30">
          REPEAT
        </span>

        <span
          className="material-symbols-outlined text-6xl text-primary"
          aria-hidden="true"
        >
          star
        </span>
      </div>
    </section>
  );
};

export default MarqueeBanner;