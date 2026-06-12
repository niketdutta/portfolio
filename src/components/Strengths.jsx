import React from "react";
import { motion } from "framer-motion";
import circle from "../assets/svg/Document.svg";
import letterN from "../assets/svg/n-yellow.svg";

const Strengths = () => {
  const journey = [
    {
      title: "Building Real Projects",
      description:
        "I enjoy turning ideas into real applications, whether it's a web app, automation tool, or something built just for fun and learning.",
    },
    {
      title: "Exploring New Technologies",
      description:
        "I'm constantly learning new frameworks, tools, and technologies to expand my skills and understand how modern software is built.",
    },
    {
      title: "Problem Solving Through Code",
      description:
        "I love tackling challenges with programming, breaking problems into smaller pieces and creating practical solutions.",
    },
    {
      title: "Growing as a Developer",
      description:
        "Every project teaches me something new. My focus is on improving consistently, building better software, and becoming a skilled engineer.",
    },
  ];

  const interests = [
    "Artificial Intelligence",
    "Software Engineering",
    "Open Source",
    "Gaming",
    "PC Hardware",
    "Cybersecurity",
    "Startups",
    "Technology",
  ];

  const toolkit = [
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Git",
    "GitHub",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Java",
    "VS Code",
  ];

  const journeyContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const journeyItem = {
    hidden: { opacity: 0, x: -30 },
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 14,
      },
    },
  };

  return (
    <section
      id="strengths"
      className="relative max-w-7xl mx-auto px-gutter py-section-gap overflow-hidden"
    >
      {/* Floating Decorations */}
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
          opacity: 0.8,
        }}
        transition={{
          y: { repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" },
          rotate: { repeat: Infinity, repeatType: "reverse", duration: 6, ease: "easeInOut" },
          opacity: { duration: 1 },
        }}
        className="absolute top-20 left-4 hidden lg:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={letterN}
          alt="N"
          className="w-24 h-24 select-none pointer-events-none"
        />
      </motion.div>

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
          opacity: 0.6,
        }}
        transition={{
          y: { repeat: Infinity, repeatType: "reverse", duration: 4, ease: "easeInOut" },
          rotate: { repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" },
          opacity: { duration: 1 },
        }}
        className="absolute top-40 right-10 hidden lg:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={circle}
          alt=""
          className="w-20 h-20 select-none pointer-events-none"
        />
      </motion.div>

      <motion.div
        drag
        dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
        dragElastic={0.2}
        whileDrag={{ scale: 1.15 }}
        whileHover={{ scale: 1.05 }}
        initial={{ y: 0, opacity: 0 }}
        animate={{
          y: [0, -18, 0],
          rotate: [-12, -8, -12],
          opacity: 0.4,
        }}
        transition={{
          y: { repeat: Infinity, repeatType: "reverse", duration: 6, ease: "easeInOut" },
          rotate: { repeat: Infinity, repeatType: "reverse", duration: 7, ease: "easeInOut" },
          opacity: { duration: 1 },
        }}
        className="absolute bottom-20 right-0 hidden lg:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={circle}
          alt=""
          className="w-32 h-32 select-none pointer-events-none"
        />
      </motion.div>

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, x: -50, rotate: -4 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 80, damping: 15 }}
        className="mb-16 select-none leading-none"
      >
        <h2
          className="
            paint-rough
            text-white
            text-[70px]
            md:text-[120px]
            lg:text-[150px]
            leading-[0.75]
            rotate-[-4deg]
          "
        >
          TECH
        </h2>

        <h2
          className="
            paint-rough
            text-primary
            text-[70px]
            md:text-[120px]
            lg:text-[150px]
            leading-[0.75]
            rotate-[-4deg]
            -mt-4
          "
        >
          JOURNEY
        </h2>

        <p className="text-on-surface-variant text-lg mt-8 max-w-xl">
          A curious student exploring technology through code and creativity.
        </p>
      </motion.div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left Side */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10"
          >
            <span className="text-primary text-2xl animate-pulse">✦</span>

            <h3 className="text-white text-3xl md:text-4xl font-bold uppercase">
              My Journey
            </h3>
          </motion.div>

          <motion.div
            variants={journeyContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-150px" }}
            className="space-y-10"
          >
            {journey.map((item, index) => (
              <motion.div
                key={index}
                variants={journeyItem}
                className="relative pl-6 border-l-2 border-primary/20 hover:border-primary transition-colors duration-300 py-2"
              >
                <div className="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-primary" />
                <h4 className="text-primary font-bold text-xl mb-2">
                  {item.title}
                </h4>

                <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Current Status Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-150px" }}
            whileHover={{ scale: 1.03, rotate: -1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="bg-primary text-black p-8 rotate-[-2deg] rounded-md shadow-xl cursor-default"
          >
            <h3 className="text-2xl font-bold uppercase mb-6">Currently</h3>

            <p className="text-lg font-medium leading-relaxed">
              Class XII Student
              <br />
              <br />
              Learning software engineering, building projects, and exploring
              new technologies every day.
            </p>
          </motion.div>

          {/* Interests */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-150px" }}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="glass-card rounded-xl p-8"
          >
            <h3 className="text-primary text-2xl font-bold uppercase mb-6">
              Interests
            </h3>

            <div className="flex flex-wrap gap-3">
              {interests.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{
                    scale: 1.08,
                    backgroundColor: "rgba(255,220,161,0.1)",
                    borderColor: "#ffdca1",
                    color: "#ffdca1",
                  }}
                  transition={{ duration: 0.2 }}
                  className="px-3 py-2 border border-outline rounded-full text-sm text-on-surface-variant cursor-default transition-all"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-150px" }}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="border-2 border-dashed border-primary rounded-xl p-8"
          >
            <h3 className="text-primary text-2xl font-bold uppercase mb-6">
              Tech Stack
            </h3>

            <div className="flex flex-wrap gap-3">
              {toolkit.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="
                    px-3
                    py-2
                    border
                    border-primary
                    rounded-full
                    text-sm
                    text-white
                    hover:bg-primary
                    hover:text-black
                    transition-all
                    duration-300
                    cursor-default
                  "
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Strengths;