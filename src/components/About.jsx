import React from 'react';
import polaroidSvg from "../assets/svg/profile-pic.svg";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-gutter py-section-gap grid grid-cols-1 md:grid-cols-12 gap-12 items-center"
    >
      {/* Left Content */}
      <div className="md:col-span-7 order-2 md:order-1">

        <div className="mb-12 select-none leading-none">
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
        </div>

        <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg mb-6">
          Hi, I'm Niket Dutta, a final-year high school student with a passion
          for software development, technology, and building cool things on the
          internet. I love creating projects, exploring new technologies, and
          continuously sharpening my skills as a developer.
        </p>

        <div className="mb-8">
          <h3 className="font-subheading text-primary text-xl mb-4">
            Technologies I've Been Working With
          </h3>

          <div className="flex flex-wrap gap-3">
            {[
              "Python",
              "JavaScript",
              "TypeScript",
              "React.js",
              "Java",
              "HTML & CSS",
            ].map((tech) => (
              <span
                key={tech}
                className="
                  px-4
                  py-2
                  border
                  border-primary
                  text-white
                  rounded-full
                  text-sm
                  hover:bg-primary
                  hover:text-on-primary
                  transition-all
                  duration-300
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg mb-10">
          When I'm not coding, you'll find me reading books, gaming, exploring
          PC hardware and tech gadgets, creating content, or working on new
          ideas and side projects. I'm a huge tech nerd who loves learning how
          things work and building things just for the fun of it.
        </p>

        {/* Social Icons */}
        <div className="mt-12 flex gap-6">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:scale-110 hover:-translate-y-1 transition-all duration-300"
            aria-label="Instagram"
          >
            <span className="material-symbols-outlined text-4xl">
              infrared
            </span>
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:scale-110 hover:-translate-y-1 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <span className="material-symbols-outlined text-4xl">
              work
            </span>
          </a>

          <a
            href="https://www.behance.net"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:scale-110 hover:-translate-y-1 transition-all duration-300"
            aria-label="Behance"
          >
            <span className="material-symbols-outlined text-4xl">
              link
            </span>
          </a>
        </div>
      </div>

      {/* Right Side SVG Polaroid */}
      <div className="md:col-span-5 order-1 md:order-2 flex justify-center items-center">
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
            hover:scale-[1.02]
            transition-transform
            duration-300
          "
          draggable="false"
        />
      </div>
    </section>
  );
};

export default About;