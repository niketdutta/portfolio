import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2400;
    const interval = 30;
    const steps = duration / interval;

    let current = 0;

    const timer = setInterval(() => {
      current++;

      const value = Math.min(
        Math.round((current / steps) * 100),
        100
      );

      setProgress(value);

      if (current >= steps) {
        clearInterval(timer);

        setTimeout(() => {
          onComplete?.();
        }, 350);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="
        fixed
        inset-0
        z-[9999]
        w-full
        h-full
        bg-[#131313]
        text-[#ffdca1]
        overflow-hidden
        select-none
      "
    >
      {/* =========================
          TOP LEFT DECORATION
      ========================= */}

      <div
        className="
          absolute
          top-2
          left-5
          md:left-7
          font-mono
          text-xs
          leading-7
          z-20
        "
      >
        <div>-</div>
        <div>-</div>
        <div>-</div>
        <div>-</div>
        <div>***</div>
        <div>-</div>
        <div>-</div>
        <div>-</div>
        <div>-</div>
      </div>

      {/* =========================
          TOP RIGHT
      ========================= */}

      <div
        className="
          absolute
          top-2
          right-6
          md:right-8
          text-2xl
          z-20
        "
      >
        +
      </div>

      {/* =========================
          INDEX
      ========================= */}

      <div
        className="
          absolute
          top-16
          right-6
          md:right-8
          font-mono
          text-[8px]
          tracking-[0.25em]
          opacity-60
          z-20
        "
      >
        0024
      </div>

      {/* =========================
          MAIN PANEL WRAPPER

          IMPORTANT:
          This controls the entire
          panel size.
      ========================= */}

      <div
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
          px-6
          md:px-10
          lg:px-14
        "
      >
        <div
          className="
            relative
            w-full
            max-w-[1530px]
            aspect-[3.4/1]
            bg-[#ffdca1]
            overflow-hidden
          "
        >
          {/* =========================
              TOP INNER LINE
          ========================= */}

          <div
            className="
              absolute
              top-[7%]
              left-[3%]
              right-[3%]
              h-px
              bg-[#131313]/30
            "
          />

          {/* =========================
              STATUS TEXT
          ========================= */}

          <div
            className="
              absolute
              left-[3%]
              top-1/2
              -translate-y-1/2
              font-mono
              text-[7px]
              md:text-[8px]
              uppercase
              leading-[1.6]
              text-[#131313]
            "
          >
            <div>&lt; BUILDING PORTFOLIO</div>
            <div>&lt; LOADING ASSETS</div>
            <div>&lt; INITIALIZING EXPERIENCE</div>
          </div>

          {/* =========================
              PERCENTAGE
          ========================= */}

          <div
            className="
              absolute
              right-[2%]
              bottom-[-1.5%]
              font-black
              text-[#131313]
              leading-[0.72]
              tracking-[-0.09em]
              text-[clamp(90px,13vw,190px)]
              whitespace-nowrap
              z-10
            "
          >
            {String(progress).padStart(3, "0")}%
          </div>

          {/* =========================
              PROGRESS LINE
          ========================= */}

          <div
            className="
              absolute
              left-[3%]
              right-[3%]
              bottom-[7%]
              h-[2px]
              bg-[#131313]/20
              z-20
            "
          >
            <motion.div
              className="
                h-full
                bg-[#131313]
                origin-left
              "
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.12,
                ease: "linear",
              }}
            />
          </div>
        </div>
      </div>

      {/* =========================
          BOTTOM LEFT
      ========================= */}

      <div
        className="
          absolute
          left-6
          md:left-8
          bottom-6
          md:bottom-8
          font-mono
          text-[8px]
          md:text-[9px]
          tracking-[0.2em]
          uppercase
          opacity-60
          z-20
        "
      >
        NIKET / PORTFOLIO
      </div>

      {/* =========================
          BOTTOM RIGHT
      ========================= */}

      <div
        className="
          absolute
          right-6
          md:right-8
          bottom-6
          md:bottom-8
          font-mono
          text-sm
          md:text-base
          z-20
        "
      >
        &lt;&lt;&lt;&lt;
      </div>
    </motion.div>
  );
};

export default Loader;