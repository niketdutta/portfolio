import React from 'react';
import circle from '../assets/svg/Document.svg';
import letterN from '../assets/svg/n-yellow.svg';

const Hero = () => {
  return (
    <section
      id="work"
      className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-gutter overflow-hidden pt-12"
    >
      <div className="relative z-10 select-none">
        <h1 className="sr-only">Niket Dutta Portfolio</h1>

        <div className="flex items-center justify-center gap-4 mb-4 relative">
          <span className="text-primary font-display-xl text-[120px] md:text-[240px] leading-none -translate-y-10 spray-paint">
            PORT
          </span>

          <span className="text-white font-headline-lg absolute top-[-20px] right-[-40px] md:right-[-60px] rotate-12 text-4xl md:text-6xl underline decoration-primary decoration-4">
            2026
          </span>
        </div>

        <div className="relative mt-[-40px] md:mt-[-100px]">
          <span
            className="
              paint-rough
              text-white
              text-[120px]
              md:text-[240px]
              leading-none
              rotate-[-4deg]
              inline-block
            "
          >
            FOLI
          </span>

          <span
            className="
              absolute
              paint-rough
              text-white
              text-[180px]
              md:text-[360px]
              leading-none
              -top-16
              md:-top-28
              -right-12
              rotate-[18deg]
              z-20
              -translate-x-16
            "
          >
            O
          </span>
        </div>

        <div className="mt-8 md:mt-4 flex flex-wrap justify-center gap-x-4 text-primary font-subheading tracking-[0.2em] uppercase text-sm md:text-xl">
          <span>Gamer</span>
          <span className="opacity-50" aria-hidden="true">
            +
          </span>
          <span>Programmer</span>
          <span className="opacity-50" aria-hidden="true">
            +
          </span>
          <span>Graphic Designer</span>
          <span className="opacity-50" aria-hidden="true">
            +
          </span>
          <span>Tech Nerd</span>
        </div>
      </div>

      {/* Floating N */}
      <div
        className="absolute top-24 left-12 hidden md:block animate-float"
        style={{ animationDelay: '-1s' }}
      >
        <img
          src={letterN}
          alt="N"
          className="w-24 h-24 opacity-90 -rotate-12 select-none pointer-events-none"
        />
      </div>

      {/* Floating Circle */}
      <div className="absolute top-1/4 right-10 hidden md:block animate-float">
        <img
          src={circle}
          alt=""
          className="w-20 h-20 opacity-80 rotate-12 select-none pointer-events-none"
        />
      </div>

      {/* Floating Circle 2 */}
      <div
        className="absolute bottom-1/4 left-10 hidden md:block animate-float"
        style={{ animationDelay: '-2s' }}
      >
        <img
          src={circle}
          alt=""
          className="w-28 h-28 opacity-70 -rotate-6 select-none pointer-events-none"
        />
      </div>
    </section>
  );
};

export default Hero;