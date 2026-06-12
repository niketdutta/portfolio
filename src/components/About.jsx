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

        {/* Heading */}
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

        {/* Intro */}
        <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg mb-8">
          Hi, I'm Niket Dutta, a Class 12 student passionate about software
          development, technology, and building things on the internet. I enjoy
          turning ideas into projects, exploring new technologies, and
          continuously improving my skills as a developer.
        </p>

        {/* Personal Statement */}
        <div className="mb-8">
          <p className="text-primary text-xl font-subheading">
            Student by day. Developer by passion. Builder by choice.
          </p>
        </div>

        {/* More About Me */}
        <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed text-lg">
          Beyond coding, I enjoy gaming, exploring PC hardware, following the
          latest tech trends, and working on side projects. I'm always curious
          about how things work and love learning by building. Whether it's
          creating a web application, experimenting with automation, or diving
          into a new technology, I'm constantly looking for opportunities to
          grow and challenge myself.
        </p>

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