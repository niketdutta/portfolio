import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  const statusMessages = [
    "Sharpening pencil tool...",
    "Tracing outline curves...",
    "Hatching doodle shading...",
    "Mixing spray paint yellow...",
    "Canvas ready!"
  ];

  const statusIndex = Math.min(
    Math.floor(progress / 20),
    statusMessages.length - 1
  );

  useEffect(() => {
    const duration = 2400; // Total duration in ms
    const intervalTime = 30; // ms per tick
    const totalSteps = duration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(Math.round((currentStep / totalSteps) * 100), 100);
      setProgress(nextProgress);

      if (currentStep >= totalSteps) {
        clearInterval(timer);
        // Add a slight delay before triggering completion to let the user see "100%" and "Canvas ready!"
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-background text-on-background z-50 flex flex-col items-center justify-center select-none font-subheading">
      <div className="flex flex-col items-center gap-8 max-w-sm w-full px-6">
        {/* Sketching SVG */}
        <div className="w-36 h-36 relative">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full drop-shadow-[0_0_15px_rgba(255,220,161,0.2)]"
          >
            {/* Base Sketch Guidelines (Thin circle background) */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#ffdca1"
              strokeWidth="0.5"
              strokeDasharray="4 4"
              opacity="0.3"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            />

            {/* Scribble hatching inside the star */}
            <motion.path
              d="M 42 48 Q 50 43, 58 48 M 40 53 Q 50 48, 60 53 M 44 58 Q 50 54, 56 58"
              fill="none"
              stroke="#ffdca1"
              strokeWidth="1.5"
              opacity="0.4"
              initial={{ pathLength: 0 }}
              animate={progress > 40 ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.8 }}
            />

            {/* Path 1: Primary rough star outline */}
            <motion.path
              d="M 50 15 L 61 38 L 88 38 L 66 54 L 75 80 L 50 64 L 25 80 L 34 54 L 12 38 L 39 38 Z"
              fill="none"
              stroke="#ffdca1"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.0, ease: "easeInOut" }}
            />

            {/* Path 2: Secondary offset manual sketch lines (overlapping double-draw) */}
            <motion.path
              d="M 48 16 C 50 16, 59 37, 60 39 C 61 41, 86 37, 87 39 C 88 41, 67 52, 67 54 C 67 56, 74 78, 73 80 C 72 82, 51 63, 49 63 C 47 63, 27 79, 26 77 C 25 75, 33 55, 32 53 C 31 51, 14 39, 15 37 C 16 35, 37 39, 38 37 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
            />
          </svg>
        </div>

        {/* Status Messages Log */}
        <div className="h-14 flex flex-col items-center justify-center text-center">
          <motion.p
            key={statusIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm uppercase tracking-widest font-bold font-label-sm"
          >
            ✦ {statusMessages[statusIndex]}
          </motion.p>
          <p className="text-white/40 text-xs mt-1 uppercase font-semibold">
            Progress: {progress}%
          </p>
        </div>

        {/* Wavy/Hatch Loading Bar Container */}
        <div 
          className="w-full border-2 border-primary p-1 bg-transparent overflow-hidden"
          style={{ borderRadius: "0px" }}
        >
          <div 
            className="h-4 bg-primary transition-all duration-300 ease-out origin-left relative"
            style={{ 
              width: `${progress}%`,
              backgroundImage: "repeating-linear-gradient(-45deg, #ffdca1, #ffdca1 4px, #131313 4px, #131313 8px)"
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Loader;
