import React from 'react';
import { motion } from 'framer-motion';
import polaroidSvg from "../assets/svg/profile-pic.svg";

const About = () => {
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-gutter py-section-gap grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
    >
      {/* Left Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        className="md:col-span-7 order-2 md:order-1"
      >
        {/* Heading */}
        <motion.div variants={itemVariants} className="mb-12 select-none leading-none">
          <h2
            className="
              paint-rough
              text-white
              text-[80px]
              md:text-[140px]
              lg:text-[170px]
              leading-[0.75]
              rotate-[-4deg]
            "
          >
            ABOUT
            <br />
            ME !
          </h2>
        </motion.div>

        {/* Intro */}
        <motion.p 
          variants={itemVariants} 
          className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg mb-8"
        >
          Hi, I'm Niket Dutta, a Class 12 student passionate about software
          development, technology, and building things on the internet. I enjoy
          turning ideas into projects, exploring new technologies, and
          continuously improving my skills as a developer.
        </motion.p>

        {/* Personal Statement */}
        <motion.div variants={itemVariants} className="mb-8">
          <p className="text-primary text-xl font-subheading">
            Student by day. Developer by passion. Builder by choice.
          </p>
        </motion.div>

        {/* More About Me */}
        <motion.p 
          variants={itemVariants} 
          className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg"
        >
          Beyond coding, I enjoy gaming, exploring PC hardware, following the
          latest tech trends, and working on side projects. I'm always curious
          about how things work and love learning by building. Whether it's
          creating a web application, experimenting with automation, or diving
          into a new technology, I'm constantly looking for opportunities to
          grow and challenge myself.
        </motion.p>
      </motion.div>

      {/* Right Side SVG Polaroid */}
      <motion.div 
        initial={{ opacity: 0, x: 100, rotate: 4 }}
        whileInView={{ opacity: 1, x: 0, rotate: -2 }}
        viewport={{ once: true, margin: "-150px" }}
        whileHover={{ scale: 1.03, rotate: 1 }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 15
        }}
        className="md:col-span-5 order-1 md:order-2 flex justify-center items-center"
      >
        <img
          src={polaroidSvg}
          alt="Niket Dutta"
          className="
            w-[320px]
            md:w-[420px]
            lg:w-[500px]
            h-auto
            select-none
            drop-shadow-xl
          "
          draggable="false"
        />
      </motion.div>
    </section>
  );
};

export default About;