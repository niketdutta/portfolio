import React from "react";
import { motion } from "framer-motion";

import circle from "../assets/svg/Document.svg";
import letterN from "../assets/svg/n-yellow.svg";

const Strengths = () => {
  // =========================================================
  // DATA
  // =========================================================

  const journey = [
    {
      number: "01",
      title: "Building Real Projects",
      description:
        "I enjoy turning ideas into real applications, whether it's a web app, automation tool, or something built just for fun and learning.",
    },
    {
      number: "02",
      title: "Exploring New Technologies",
      description:
        "I'm constantly learning new frameworks, tools, and technologies to expand my skills and understand how modern software is built.",
    },
    {
      number: "03",
      title: "Problem Solving Through Code",
      description:
        "I love tackling challenges with programming, breaking problems into smaller pieces and creating practical solutions.",
    },
    {
      number: "04",
      title: "Growing as a Developer",
      description:
        "Every project teaches me something new. My focus is on improving consistently, building better software, and becoming a skilled engineer.",
    },
  ];

  // =========================================================
  // ANIMATION VARIANTS
  // =========================================================

  const journeyContainer = {
    hidden: {
      opacity: 0,
    },

    visible: {
      opacity: 1,

      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const journeyItem = {
    hidden: {
      opacity: 0,
      x: -30,
    },

    visible: {
      opacity: 1,
      x: 0,

      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  // =========================================================
  // COMPONENT
  // =========================================================

  return (
    <section
      id="strengths"
      className="
        relative
        max-w-7xl
        mx-auto
        px-gutter
        py-section-gap
        overflow-hidden
      "
    >
      {/* =====================================================
          FLOATING DECORATION — N
      ===================================================== */}

      <motion.div
        drag
        dragConstraints={{
          left: -50,
          right: 50,
          top: -50,
          bottom: 50,
        }}
        dragElastic={0.2}
        whileDrag={{
          scale: 1.15,
        }}
        whileHover={{
          scale: 1.05,
        }}
        initial={{
          y: 0,
          opacity: 0,
        }}
        animate={{
          y: [0, -15, 0],
          rotate: [-12, -8, -12],
          opacity: 0.8,
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 5,
            ease: "easeInOut",
          },

          rotate: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 6,
            ease: "easeInOut",
          },

          opacity: {
            duration: 1,
          },
        }}
        className="
          absolute
          top-20
          left-4
          hidden
          lg:block
          cursor-grab
          active:cursor-grabbing
          z-20
        "
      >
        <img
          src={letterN}
          alt="N"
          className="
            w-24
            h-24
            select-none
            pointer-events-none
          "
        />
      </motion.div>

      {/* =====================================================
          FLOATING DECORATION — SMALL CIRCLE
      ===================================================== */}

      <motion.div
        drag
        dragConstraints={{
          left: -50,
          right: 50,
          top: -50,
          bottom: 50,
        }}
        dragElastic={0.2}
        whileDrag={{
          scale: 1.15,
        }}
        whileHover={{
          scale: 1.05,
        }}
        initial={{
          y: 0,
          opacity: 0,
        }}
        animate={{
          y: [0, -12, 0],
          rotate: [12, 16, 12],
          opacity: 0.6,
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 4,
            ease: "easeInOut",
          },

          rotate: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 5,
            ease: "easeInOut",
          },

          opacity: {
            duration: 1,
          },
        }}
        className="
          absolute
          top-40
          right-10
          hidden
          lg:block
          cursor-grab
          active:cursor-grabbing
          z-20
        "
      >
        <img
          src={circle}
          alt=""
          className="
            w-20
            h-20
            select-none
            pointer-events-none
          "
        />
      </motion.div>

      {/* =====================================================
          FLOATING DECORATION — LARGE CIRCLE
      ===================================================== */}

      <motion.div
        drag
        dragConstraints={{
          left: -50,
          right: 50,
          top: -50,
          bottom: 50,
        }}
        dragElastic={0.2}
        whileDrag={{
          scale: 1.15,
        }}
        whileHover={{
          scale: 1.05,
        }}
        initial={{
          y: 0,
          opacity: 0,
        }}
        animate={{
          y: [0, -18, 0],
          rotate: [-12, -8, -12],
          opacity: 0.4,
        }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 6,
            ease: "easeInOut",
          },

          rotate: {
            repeat: Infinity,
            repeatType: "reverse",
            duration: 7,
            ease: "easeInOut",
          },

          opacity: {
            duration: 1,
          },
        }}
        className="
          absolute
          bottom-20
          right-0
          hidden
          lg:block
          cursor-grab
          active:cursor-grabbing
          z-20
        "
      >
        <img
          src={circle}
          alt=""
          className="
            w-32
            h-32
            select-none
            pointer-events-none
          "
        />
      </motion.div>

      {/* =====================================================
          MY JOURNEY
      ===================================================== */}

      <div
        className="
          grid
          lg:grid-cols-12
          gap-12
          relative
          z-10
        "
      >
        {/* ===================================================
            LEFT — JOURNEY
        =================================================== */}

        <div className="lg:col-span-7">
          {/* SECTION TITLE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              flex
              items-center
              gap-3
              mb-10
            "
          >
            <span
              className="
                text-primary
                text-2xl
                animate-pulse
              "
            >
              ✦
            </span>

            <h3
              className="
                text-white
                text-3xl
                md:text-4xl
                font-bold
                uppercase
              "
            >
              My Journey
            </h3>
          </motion.div>

          {/* JOURNEY ITEMS */}

          <motion.div
            variants={journeyContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: "-150px",
            }}
            className="space-y-10"
          >
            {journey.map((item) => (
              <motion.div
                key={item.number}
                variants={journeyItem}
                className="
                  group
                  relative
                  pl-8
                  border-l-2
                  border-primary/20
                  hover:border-primary
                  transition-colors
                  duration-300
                  py-2
                "
              >
                {/* NUMBER */}

                <div
                  className="
                    absolute
                    -left-[15px]
                    top-2
                    w-7
                    h-7
                    rounded-full
                    bg-background
                    border
                    border-primary/30
                    flex
                    items-center
                    justify-center
                    font-mono
                    text-[8px]
                    text-primary
                    group-hover:border-primary
                    transition-colors
                  "
                >
                  {item.number}
                </div>

                {/* TITLE */}

                <h4
                  className="
                    text-primary
                    font-bold
                    text-xl
                    mb-2
                  "
                >
                  {item.title}
                </h4>

                {/* DESCRIPTION */}

                <p
                  className="
                    text-on-surface-variant
                    text-lg
                    leading-relaxed
                    max-w-2xl
                  "
                >
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ===================================================
            RIGHT — BUILD PHILOSOPHY
        =================================================== */}

        <div
          className="
            lg:col-span-5
            flex
            items-start
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              rotate: 2,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotate: -2,
            }}
            viewport={{
              once: true,
              margin: "-100px",
            }}
            whileHover={{
              rotate: 0,
              scale: 1.02,
              y: -5,
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
            }}
            className="
              relative
              w-full
              bg-primary
              text-black
              p-8
              md:p-10
              shadow-xl
              overflow-hidden
            "
          >
            {/* DECORATIVE NUMBER */}

            <span
              className="
                absolute
                -right-4
                -top-10
                text-[150px]
                md:text-[190px]
                font-black
                leading-none
                opacity-10
                select-none
              "
            >
              03
            </span>

            {/* LABEL */}

            <p
              className="
                font-mono
                text-[9px]
                tracking-[0.3em]
                mb-8
              "
            >
              BUILD PHILOSOPHY
            </p>

            {/* BIG TEXT */}

            <h3
              className="
                text-4xl
                md:text-5xl
                font-black
                leading-[0.9]
                tracking-[-0.05em]
                max-w-sm
              "
            >
              BUILD.
              <br />
              BREAK.
              <br />
              LEARN.
              <br />
              REPEAT.
            </h3>

            {/* DESCRIPTION */}

            <div
              className="
                border-t
                border-black/30
                mt-8
                pt-6
              "
            >
              <p
                className="
                  font-mono
                  text-sm
                  leading-relaxed
                  max-w-md
                "
              >
                Every project teaches me something new.
                The goal isn't to know everything — it's
                to keep building and getting better.
              </p>
            </div>

            {/* FOOTER */}

            <div
              className="
                flex
                justify-between
                items-end
                mt-8
              "
            >
              <span
                className="
                  font-mono
                  text-[8px]
                  tracking-widest
                "
              >
                NIKET.DUTTA
              </span>

              <span
                className="
                  text-3xl
                  rotate-[-8deg]
                "
              >
                ✦
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM STATEMENT
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          margin: "-100px",
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          mt-28
          text-center
          relative
          z-10
        "
      >
        <p
          className="
            font-mono
            text-[9px]
            md:text-xs
            tracking-[0.25em]
            text-white/30
            uppercase
            mb-4
          "
        >
          Personal archive / entry complete
        </p>

        <h3
          className="
            paint-rough
            text-white
            text-4xl
            md:text-6xl
            rotate-[-2deg]
          "
        >
          NOT EVERYTHING ABOUT ME
          <br />
          FITS ON ONE CARD.
        </h3>
      </motion.div>
    </section>
  );
};

export default Strengths;