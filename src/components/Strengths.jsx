import React from "react";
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

  return (
    <section
      id="strengths"
      className="relative max-w-7xl mx-auto px-gutter py-section-gap overflow-hidden"
    >
      {/* Floating Decorations */}

      <div
        className="absolute top-20 left-4 hidden lg:block animate-float"
        style={{ animationDelay: "-1s" }}
      >
        <img
          src={letterN}
          alt="N"
          className="w-24 h-24 opacity-80 -rotate-12 select-none pointer-events-none"
        />
      </div>

      <div className="absolute top-40 right-10 hidden lg:block animate-float">
        <img
          src={circle}
          alt=""
          className="w-20 h-20 opacity-60 rotate-12 select-none pointer-events-none"
        />
      </div>

      <div
        className="absolute bottom-20 right-0 hidden lg:block animate-float"
        style={{ animationDelay: "-2s" }}
      >
        <img
          src={circle}
          alt=""
          className="w-32 h-32 opacity-40 -rotate-12 select-none pointer-events-none"
        />
      </div>

      {/* Heading */}

      <div className="mb-16 select-none leading-none">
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
      </div>

      {/* Main Grid */}

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left Side */}

        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-10">
            <span className="text-primary text-2xl">✦</span>

            <h3 className="text-white text-3xl md:text-4xl font-bold uppercase">
              My Journey
            </h3>
          </div>

          <div className="space-y-10">
            {journey.map((item, index) => (
              <div key={index}>
                <h4 className="text-primary font-bold text-xl mb-2">
                  {item.title}
                </h4>

                <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side */}

        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Current Status Card */}

          <div className="bg-primary text-black p-8 rotate-[-2deg] rounded-md shadow-xl">
            <h3 className="text-2xl font-bold uppercase mb-6">
              Currently
            </h3>

            <p className="text-lg font-medium leading-relaxed">
              Class XII Student
              <br />
              <br />
              Learning software engineering, building projects, and exploring
              new technologies every day.
            </p>
          </div>

          {/* Interests */}

          <div className="glass-card rounded-xl p-8">
            <h3 className="text-primary text-2xl font-bold uppercase mb-6">
              Interests
            </h3>

            <div className="flex flex-wrap gap-3">
              {interests.map((item) => (
                <span
                  key={item}
                  className="px-3 py-2 border border-outline rounded-full text-sm text-on-surface-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}

          <div className="border-2 border-dashed border-primary rounded-xl p-8">
            <h3 className="text-primary text-2xl font-bold uppercase mb-6">
              Tech Stack
            </h3>

            <div className="flex flex-wrap gap-3">
              {toolkit.map((tech) => (
                <span
                  key={tech}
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
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strengths;