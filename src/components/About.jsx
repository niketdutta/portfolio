import React, { useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import polaroidSvg from "../assets/svg/profile-pic.svg";

const About = () => {
  const [flipped, setFlipped] = useState(false);

  // =========================================================
  // 3D TILT
  // =========================================================

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    {
      stiffness: 180,
      damping: 20,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    {
      stiffness: 180,
      damping: 20,
    }
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // =========================================================
  // DATA
  // =========================================================

  const skills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "Java",
    "HTML",
    "CSS",
    "Git",
  ];

  const interests = [
    "Gaming",
    "PC Hardware",
    "AI & Technology",
    "Tech Gadgets",
    "Side Projects",
    "Content Creation",
  ];

  const artists = [
    ["01", "Frank Ocean"],
    ["02", "Daniel Caesar"],
    ["03", "The Weeknd"],
  ];

  // =========================================================
  // COMPONENT
  // =========================================================

  return (
    <section
      id="about"
      className="
        min-h-screen
        max-w-7xl
        mx-auto
        px-gutter
        py-section-gap
      "
    >
      {/* =====================================================
          SECTION LABEL
      ===================================================== */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <span
          className="
            font-mono
            text-sm
            tracking-[0.3em]
            text-white/40
          "
        >
          02 / ABOUT
        </span>
      </motion.div>

      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div
        className="
          grid
          grid-cols-1
          lg:grid-cols-12
          gap-14
          items-center
        "
      >

        {/* ===================================================
            LEFT SIDE
        =================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            x: -40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 18,
          }}
          className="lg:col-span-4"
        >

          <h2
            className="
              paint-rough
              text-white
              text-[80px]
              md:text-[120px]
              leading-[0.75]
              rotate-[-4deg]
              select-none
            "
          >
            ABOUT
            <br />
            ME!
          </h2>

          <p
            className="
              mt-10
              text-lg
              text-on-surface-variant
              leading-relaxed
            "
          >
            I'm Niket Dutta — a student, developer and builder
            who enjoys turning random ideas into things that
            actually work.
          </p>

          <p
            className="
              mt-5
              text-lg
              text-on-surface-variant
              leading-relaxed
            "
          >
            I like experimenting with technology, building side
            projects, gaming, exploring hardware and learning
            how things work.
          </p>

          {/* INTERACTION HINT */}

          <div
            className="
              mt-8
              flex
              items-center
              gap-3
            "
          >
            <span
              className="
                w-2
                h-2
                rounded-full
                bg-primary
                animate-pulse
              "
            />

            <span
              className="
                font-mono
                text-xs
                uppercase
                tracking-widest
                text-white/50
              "
            >
              Interactive License
            </span>
          </div>

        </motion.div>


        {/* ===================================================
            CARD
        =================================================== */}

        <div
          className="
            lg:col-span-8
            flex
            justify-center
          "
          style={{
            perspective: "1800px",
          }}
        >

          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => setFlipped(!flipped)}
            style={{
              rotateX,
              rotateY,
            }}
            className="
              relative
              w-full
              max-w-[720px]
              aspect-[1.58/1]
              cursor-pointer
            "
          >

            {/* =================================================
                FLIP CONTAINER
            ================================================= */}

            <motion.div
              animate={{
                rotateY: flipped ? 180 : 0,
              }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformStyle: "preserve-3d",
              }}
              className="
                relative
                w-full
                h-full
              "
            >

              {/* =================================================
                  FRONT
              ================================================= */}

              <div
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  rounded-[18px]
                  bg-[#eee9df]
                  text-black
                  border-2
                  border-black
                  shadow-[12px_15px_0px_rgba(0,0,0,0.35)]
                  p-3
                  md:p-5
                "
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >

                <div
                  className="
                    relative
                    w-full
                    h-full
                    rounded-[11px]
                    border-2
                    border-dashed
                    border-black/50
                    p-4
                    md:p-6
                    overflow-hidden
                  "
                >

                  {/* STARS */}

                  <div
                    className="
                      absolute
                      top-2
                      left-5
                      right-5
                      flex
                      justify-between
                      text-[#7894b5]
                      text-lg
                      md:text-2xl
                    "
                  >
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>


                  {/* FRONT CONTENT */}

                  <div
                    className="
                      grid
                      grid-cols-12
                      gap-4
                      h-full
                      pt-6
                    "
                  >

                    {/* PHOTO */}

                    <div
                      className="
                        col-span-5
                        flex
                        items-center
                        justify-center
                      "
                    >

                      <div
                        className="
                          relative
                          bg-white
                          p-2
                          pb-6
                          md:pb-8
                          rotate-[-3deg]
                          shadow-md
                          w-full
                          max-w-[230px]
                        "
                      >

                        <img
                          src={polaroidSvg}
                          alt="Niket Dutta"
                          className="w-full h-auto"
                          draggable="false"
                        />

                        <span
                          className="
                            absolute
                            bottom-1
                            left-0
                            right-0
                            text-center
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            tracking-widest
                          "
                        >
                          NIKET / 0024
                        </span>

                      </div>

                    </div>


                    {/* FRONT DETAILS */}

                    <div
                      className="
                        col-span-7
                        flex
                        flex-col
                      "
                    >

                      {/* TITLE */}

                      <div
                        className="
                          flex
                          justify-between
                          items-start
                        "
                      >

                        <div>

                          <h3
                            className="
                              font-black
                              text-[25px]
                              md:text-[48px]
                              leading-[0.8]
                              tracking-[-0.06em]
                            "
                          >
                            DEVELOPER
                          </h3>

                          <h3
                            className="
                              font-black
                              text-[21px]
                              md:text-[42px]
                              leading-none
                              tracking-[-0.05em]
                            "
                          >
                            LICENSE
                          </h3>

                        </div>


                        <div
                          className="
                            text-right
                            font-mono
                          "
                        >

                          <p
                            className="
                              text-[6px]
                              md:text-[8px]
                            "
                          >
                            # OF LICENSE
                          </p>

                          <p
                            className="
                              text-lg
                              md:text-2xl
                              tracking-[0.15em]
                            "
                          >
                            0024
                          </p>

                        </div>

                      </div>


                      {/* DESCRIPTION */}

                      <p
                        className="
                          font-mono
                          text-[6px]
                          md:text-[9px]
                          leading-relaxed
                          mt-4
                          max-w-[95%]
                        "
                      >
                        This license certifies the holder as a
                        curious human obsessed with software,
                        technology, experimentation and building
                        things from scratch.
                      </p>


                      {/* STAMP */}

                      <div
                        className="
                          self-start
                          border-2
                          border-[#4d8052]
                          text-[#4d8052]
                          font-black
                          px-2
                          py-1
                          rotate-[-4deg]
                          mt-2
                          text-[7px]
                          md:text-xs
                        "
                      >
                        BUILDS THINGS
                      </div>


                      {/* INFORMATION */}

                      <div
                        className="
                          grid
                          grid-cols-2
                          border-t
                          border-black
                          mt-3
                          font-mono
                        "
                      >

                        <div
                          className="
                            py-2
                            border-r
                            border-black
                          "
                        >

                          <p className="text-[5px] md:text-[7px]">
                            FIRST NAME
                          </p>

                          <p className="font-bold text-xs md:text-sm">
                            NIKET
                          </p>

                        </div>


                        <div className="py-2 pl-2">

                          <p className="text-[5px] md:text-[7px]">
                            OCCUPATION
                          </p>

                          <p className="font-bold text-[8px] md:text-sm">
                            STUDENT / DEVELOPER
                          </p>

                        </div>


                        <div
                          className="
                            py-2
                            border-t
                            border-r
                            border-black
                          "
                        >

                          <p className="text-[5px] md:text-[7px]">
                            EDUCATION
                          </p>

                          <p className="font-bold text-[8px] md:text-sm">
                            Senior Secondary Student
                          </p>

                        </div>


                        <div
                          className="
                            py-2
                            pl-2
                            border-t
                            border-black
                          "
                        >

                          <p className="text-[5px] md:text-[7px]">
                            STATUS
                          </p>

                          <p className="font-bold text-[8px] md:text-sm">
                            BUILDING
                          </p>

                        </div>

                      </div>


                      {/* EXPERTISE */}

                      <div
                        className="
                          border
                          border-black
                          p-2
                          mt-auto
                        "
                      >

                        <p
                          className="
                            text-[5px]
                            md:text-[7px]
                            font-mono
                          "
                        >
                          EXPERTISE
                        </p>

                        <p
                          className="
                            font-mono
                            font-bold
                            text-[7px]
                            md:text-xs
                          "
                        >
                          SOFTWARE · WEB · AI · AUTOMATION
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* BARCODE */}

                  <div
                    className="
                      absolute
                      bottom-3
                      left-5
                      flex
                      gap-[2px]
                      items-end
                      h-5
                    "
                  >

                    {[3, 1, 2, 1, 4, 2, 1, 3, 2, 1, 4, 2, 1].map(
                      (width, index) => (
                        <span
                          key={index}
                          style={{
                            width: `${width}px`,
                          }}
                          className="h-full bg-black"
                        />
                      )
                    )}

                  </div>

                </div>

              </div>


              {/* =================================================
                  BACK
              ================================================= */}

              <div
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  rounded-[18px]
                  bg-[#eee9df]
                  text-black
                  border-2
                  border-black
                  shadow-[12px_15px_0px_rgba(0,0,0,0.35)]
                  p-3
                  md:p-5
                "
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >

                <div
                  className="
                    relative
                    w-full
                    h-full
                    rounded-[11px]
                    border-2
                    border-dashed
                    border-black/50
                    px-5
                    py-4
                    md:px-7
                    md:py-5
                    overflow-hidden
                    flex
                    flex-col
                  "
                >

                  {/* =============================================
                      BACK HEADER
                  ============================================= */}

                  <div
                    className="
                      flex
                      justify-between
                      items-start
                      border-b
                      border-black
                      pb-3
                      shrink-0
                    "
                  >

                    <div>

                      <p
                        className="
                          font-mono
                          text-[6px]
                          md:text-[8px]
                          tracking-[0.25em]
                        "
                      >
                        DEVELOPER LICENSE
                      </p>

                      <h3
                        className="
                          font-black
                          text-2xl
                          md:text-4xl
                          leading-none
                          tracking-[-0.05em]
                        "
                      >
                        PERSONAL DETAILS
                      </h3>

                    </div>


                    <span
                      className="
                        font-mono
                        text-lg
                        md:text-3xl
                        leading-none
                      "
                    >
                      0024
                    </span>

                  </div>


                  {/* =============================================
                      MAIN BACK CONTENT
                  ============================================= */}

                  <div
                    className="
                      grid
                      grid-cols-2
                      gap-x-10
                      mt-4
                    "
                  >

                    {/* =========================================
                        LEFT COLUMN
                    ========================================= */}

                    <div>

                      {/* SKILLS */}

                      <div>

                        <p
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            tracking-[0.2em]
                            mb-2
                          "
                        >
                          SKILLS
                        </p>

                        <div
                          className="
                            flex
                            flex-wrap
                            gap-1.5
                          "
                        >

                          {skills.map((skill) => (
                            <span
                              key={skill}
                              className="
                                border
                                border-black
                                px-2
                                py-1
                                font-mono
                                text-[6px]
                                md:text-[8px]
                                leading-none
                              "
                            >
                              {skill}
                            </span>
                          ))}

                        </div>

                      </div>


                      {/* FAVORITE ARTISTS */}

                      <div className="mt-6">

                        <p
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            tracking-[0.2em]
                            mb-2
                          "
                        >
                          FAVORITE ARTISTS
                        </p>

                        <div>

                          {artists.map(([number, artist]) => (
                            <div
                              key={artist}
                              className="
                                flex
                                items-center
                                gap-3
                                border-b
                                border-black/25
                                py-1
                                font-mono
                              "
                            >

                              <span
                                className="
                                  text-[6px]
                                  md:text-[8px]
                                  opacity-50
                                  w-5
                                "
                              >
                                {number}
                              </span>

                              <span
                                className="
                                  text-[8px]
                                  md:text-[11px]
                                  font-bold
                                  uppercase
                                "
                              >
                                {artist}
                              </span>

                            </div>
                          ))}

                        </div>

                      </div>

                    </div>


                    {/* =========================================
                        RIGHT COLUMN
                    ========================================= */}

                    <div>

                      {/* THINGS I LIKE */}

                      <div>

                        <p
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            tracking-[0.2em]
                            mb-2
                          "
                        >
                          THINGS I LIKE
                        </p>

                        <ul
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            space-y-2
                          "
                        >

                          {interests.map((interest) => (
                            <li key={interest}>
                              → {interest}
                            </li>
                          ))}

                        </ul>

                      </div>


                      {/* EDUCATION */}

                      <div className="mt-6">

                        <p
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            tracking-[0.2em]
                            mb-2
                          "
                        >
                          EDUCATION
                        </p>

                        <p
                          className="
                            font-mono
                            text-[7px]
                            md:text-[9px]
                            mt-2
                          "
                        >
                          Senior Secondary Student
                        </p>

                      </div>

                    </div>

                  </div>


                  {/* =============================================
                      CURRENTLY
                  ============================================= */}

                  <div
                    className="
                      mt-auto
                      border-t
                      border-black
                      pt-2
                      pb-2
                    "
                  >

                    <p
                      className="
                        font-mono
                        text-[7px]
                        md:text-[9px]
                        tracking-[0.2em]
                        mb-1
                      "
                    >
                      CURRENTLY
                    </p>

                    <p
                      className="
                        font-mono
                        text-[7px]
                        md:text-[9px]
                        leading-relaxed
                      "
                    >
                      Learning, experimenting and building things
                      that turn random ideas into actual projects.
                    </p>

                  </div>


                  {/* =============================================
                      FOOTER
                  ============================================= */}

                  <div
                    className="
                      flex
                      justify-between
                      items-center
                      gap-4
                      pt-2
                      shrink-0
                    "
                  >

                    <p
                      className="
                        font-mono
                        text-[6px]
                        md:text-[8px]
                        italic
                      "
                    >
                      "Curiosity → Experiment → Build → Repeat."
                    </p>

                    <span
                      className="
                        border-2
                        border-black
                        px-2
                        py-1
                        font-black
                        text-[6px]
                        md:text-[8px]
                        rotate-[-3deg]
                        whitespace-nowrap
                      "
                    >
                      KEEP BUILDING
                    </span>

                  </div>

                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </div>


      {/* =====================================================
          FLIP HINT
      ===================================================== */}

      <motion.p
        initial={{
          opacity: 0,
        }}
        whileInView={{
          opacity: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: 0.7,
        }}
        className="
          text-center
          mt-10
          font-mono
          text-[10px]
          tracking-[0.2em]
          text-white/30
          uppercase
        "
      >
        Click / tap the license to flip it
      </motion.p>

    </section>
  );
};

export default About;