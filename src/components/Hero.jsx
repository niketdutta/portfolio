import React from 'react';
import { motion } from 'framer-motion';
import circle from '../assets/svg/Document.svg';
import letterN from '../assets/svg/n-yellow.svg';

const Hero = () => {
  const rolesContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.6
      }
    }
  };

  const roleItem = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 12
      }
    }
  };

  return (
    <section
      id="work"
      className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-gutter overflow-hidden pt-12"
    >
      <div className="relative z-10 select-none">
        <h1 className="sr-only">Niket Dutta Portfolio</h1>

        <div className="flex items-center justify-center gap-4 mb-4 relative">
          <motion.span
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay: 0.1
            }}
            className="text-primary font-display-xl text-[120px] md:text-[240px] leading-none -translate-y-10 spray-paint inline-block"
          >
            PORT
          </motion.span>

          <motion.span
            initial={{ scale: 0, rotate: 0 }}
            animate={{ scale: 1, rotate: 12 }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 10,
              delay: 0.5
            }}
            className="text-white font-headline-lg absolute top-[-20px] right-[-40px] md:right-[-60px] text-4xl md:text-6xl underline decoration-primary decoration-4 inline-block"
          >
            2026
          </motion.span>
        </div>

        <div className="relative mt-[-40px] md:mt-[-100px] flex items-center justify-center">
          <motion.span
            initial={{ x: 150, opacity: 0, rotate: -15 }}
            animate={{ x: 0, opacity: 1, rotate: -4 }}
            transition={{
              type: 'spring',
              stiffness: 100,
              damping: 15,
              delay: 0.2
            }}
            className="
              paint-rough
              text-white
              text-[120px]
              md:text-[240px]
              leading-none
              inline-block
            "
          >
            FOLI
          </motion.span>

          <motion.span
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: 18 }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 12,
              delay: 0.35
            }}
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
              z-20
              -translate-x-16
              inline-block
            "
          >
            O
          </motion.span>
        </div>

        <motion.div
          variants={rolesContainer}
          initial="hidden"
          animate="visible"
          className="mt-8 md:mt-4 flex flex-wrap justify-center gap-x-4 text-primary font-subheading tracking-[0.2em] uppercase text-sm md:text-xl"
        >
          <motion.span variants={roleItem}>Gamer</motion.span>
          <motion.span variants={roleItem} className="opacity-50" aria-hidden="true">
            +
          </motion.span>
          <motion.span variants={roleItem}>Programmer</motion.span>
          <motion.span variants={roleItem} className="opacity-50" aria-hidden="true">
            +
          </motion.span>
          <motion.span variants={roleItem}>Graphic Designer</motion.span>
          <motion.span variants={roleItem} className="opacity-50" aria-hidden="true">
            +
          </motion.span>
          <motion.span variants={roleItem}>Tech Nerd</motion.span>
        </motion.div>
      </div>

      {/* Floating Interactive N */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        whileDrag={{ scale: 1.15 }}
        whileHover={{ scale: 1.05 }}
        initial={{ y: 0, opacity: 0 }}
        animate={{
          y: [0, -15, 0],
          rotate: [-12, -8, -12],
          opacity: 0.9
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 5,
            ease: 'easeInOut',
            delay: 0.2
          },
          rotate: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 6,
            ease: 'easeInOut',
            delay: 0.2
          },
          opacity: { duration: 1, delay: 0.5 }
        }}
        className="absolute top-24 left-12 hidden md:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={letterN}
          alt="N"
          className="w-24 h-24 select-none pointer-events-none"
        />
      </motion.div>

      {/* Floating Interactive Circle 1 */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        whileDrag={{ scale: 1.15 }}
        whileHover={{ scale: 1.05 }}
        initial={{ y: 0, opacity: 0 }}
        animate={{
          y: [0, -12, 0],
          rotate: [12, 16, 12],
          opacity: 0.8
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 4,
            ease: 'easeInOut'
          },
          rotate: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 5,
            ease: 'easeInOut'
          },
          opacity: { duration: 1, delay: 0.6 }
        }}
        className="absolute top-1/4 right-10 hidden md:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={circle}
          alt=""
          className="w-20 h-20 select-none pointer-events-none"
        />
      </motion.div>

      {/* Floating Interactive Circle 2 */}
      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        whileDrag={{ scale: 1.15 }}
        whileHover={{ scale: 1.05 }}
        initial={{ y: 0, opacity: 0 }}
        animate={{
          y: [0, -18, 0],
          rotate: [-6, -2, -6],
          opacity: 0.7
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 6,
            ease: 'easeInOut',
            delay: 0.4
          },
          rotate: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 7,
            ease: 'easeInOut',
            delay: 0.4
          },
          opacity: { duration: 1, delay: 0.7 }
        }}
        className="absolute bottom-1/4 left-10 hidden md:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={circle}
          alt=""
          className="w-28 h-28 select-none pointer-events-none"
        />
      </motion.div>
    </section>
  );
};

export default Hero;