import React from "react";
import { motion } from "framer-motion";
import circle from "../assets/svg/Document.svg";
import letterN from "../assets/svg/n-yellow.svg";

const projects = [
  {
    id: 1,
    name: "Portfolio Website",
    description:
      "Latest version of my personal portfolio website built with React and Tailwind CSS.",
    language: "React",
    stars: 0,
    forks: 0,
    url: "https://github.com/PhoenixUchiha/Niket-V2.git",
  },
  {
    id: 2,
    name: "OrchtraJs",
    description:
      "A discord lavalink library to make music bot easier.",
    language: "Typescript",
    stars: 0,
    forks: 0,
    url: "https://github.com/PhoenixUchiha/Orchtra.git",
  },
  {
    id: 3,
    name: "Discord Bot",
    description:
      "A custom Discord bot with moderation and utility commands.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    url: "https://github.com/PhoenixUchiha/Ultimate-Discord-Bot-Handler.git",
  },
];

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <section
      id="projects"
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
          rotate: [12, 16, 12],
          opacity: 0.7
        }}
        transition={{
          y: { repeat: Infinity, repeatType: "reverse", duration: 5, ease: "easeInOut" },
          rotate: { repeat: Infinity, repeatType: "reverse", duration: 6, ease: "easeInOut" },
          opacity: { duration: 1, delay: 0.2 }
        }}
        className="absolute top-20 right-8 hidden lg:block cursor-grab active:cursor-grabbing z-20"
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
          opacity: 0.4
        }}
        transition={{
          y: { repeat: Infinity, repeatType: "reverse", duration: 4, ease: "easeInOut" },
          opacity: { duration: 1 }
        }}
        className="absolute bottom-16 left-6 hidden lg:block cursor-grab active:cursor-grabbing z-20"
      >
        <img
          src={circle}
          alt=""
          className="w-24 h-24 select-none pointer-events-none"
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
          GITHUB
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
          PROJECTS!
        </h2>

        <p className="text-on-surface-variant text-lg mt-8 max-w-xl">
          Some of my featured projects and experiments.
        </p>
      </motion.div>

      {/* Projects */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
      >
        {projects.map((project, index) => (
          <motion.a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            className="group block"
          >
            <motion.div
              whileHover={{
                y: -12,
                scale: 1.03,
                rotate: index === 0 ? 0 : index === 1 ? -1 : 1
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20
              }}
              className={`
                h-full rounded-2xl p-7 shadow-xl cursor-pointer
                ${
                  index === 0
                    ? "glass-card rotate-[-2deg]"
                    : index === 1
                    ? "bg-primary text-black rotate-[1deg]"
                    : "border-2 border-dashed border-primary rotate-[-1deg]"
                }
              `}
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  className={`text-xs uppercase tracking-[0.2em] ${
                    index === 1 ? "text-black/70" : "text-primary"
                  }`}
                >
                  Featured Project
                </span>

                <motion.span 
                  className="text-lg inline-block"
                  whileHover={{ x: 5, y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  ↗
                </motion.span>
              </div>

              <h3 className="text-2xl font-bold uppercase break-words mb-4">
                {project.name}
              </h3>

              <p
                className={`leading-relaxed min-h-[100px] ${
                  index === 1
                    ? "text-black/80"
                    : "text-on-surface-variant"
                }`}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <span
                  className={`px-3 py-1 rounded-full text-xs border ${
                    index === 1
                      ? "border-black/30"
                      : "border-primary"
                  }`}
                >
                  {project.language}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs border ${
                    index === 1
                      ? "border-black/30"
                      : "border-primary"
                  }`}
                >
                  ⭐ {project.stars}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs border ${
                    index === 1
                      ? "border-black/30"
                      : "border-primary"
                  }`}
                >
                  🍴 {project.forks}
                </span>
              </div>

              <div
                className={`mt-8 font-bold uppercase text-sm ${
                  index === 1
                    ? "text-black"
                    : "text-primary"
                }`}
              >
                View Repository →
              </div>
            </motion.div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;