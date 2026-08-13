import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const songs = [
  {
    title: "Novacane",
    artist: "Frank Ocean",
    src: "src/assets/music/Novacane.mp3",
  },
  {
    title: "Always",
    artist: "Daniel Caesar",
    src: "src/assets/music/Always.mp3",
  },
  {
    title: "Party",
    artist: "The Weeknd",
    src: "src/assets/music/Party.mp3",
  },
];

const VinylPlayer = () => {
  const audioRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);

  const song = songs[currentSong];

  // =========================================================
  // PLAY / PAUSE
  // =========================================================

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  };

  // =========================================================
  // CHANGE SONG
  // =========================================================

  const changeSong = async (index) => {
    setCurrentSong(index);
    setProgress(0);

    setTimeout(async () => {
      if (!audioRef.current) return;

      try {
        audioRef.current.currentTime = 0;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }, 50);
  };

  const nextSong = () => {
    const next = (currentSong + 1) % songs.length;
    changeSong(next);
  };

  const previousSong = () => {
    const previous =
      (currentSong - 1 + songs.length) % songs.length;

    changeSong(previous);
  };

  // =========================================================
  // AUDIO EVENTS
  // =========================================================

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const updateProgress = () => {
      setProgress(audio.currentTime);
    };

    const loadedMetadata = () => {
      setDuration(audio.duration);
    };

    const songEnded = () => {
      nextSong();
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("loadedmetadata", loadedMetadata);
    audio.addEventListener("ended", songEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("loadedmetadata", loadedMetadata);
      audio.removeEventListener("ended", songEnded);
    };
  }, [currentSong]);

  // =========================================================
  // PROGRESS
  // =========================================================

  const handleProgress = (event) => {
    const value = Number(event.target.value);

    if (!audioRef.current) return;

    audioRef.current.currentTime = value;
    setProgress(value);
  };

  // =========================================================
  // FORMAT TIME
  // =========================================================

  const formatTime = (time) => {
    if (!time || Number.isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <>
      {/* =====================================================
          AUDIO
      ===================================================== */}

      <audio
        ref={audioRef}
        src={song.src}
        preload="metadata"
      />

      {/* =====================================================
          PLAYER WRAPPER
      ===================================================== */}

      <motion.div
        drag
        dragMomentum={false}
        dragElastic={0.08}
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 18,
        }}
        className="
          fixed
          bottom-6
          right-6
          z-[100]
          cursor-grab
          active:cursor-grabbing
        "
      >
        <AnimatePresence mode="wait">

          {/* =================================================
              HIDDEN STATE
          ================================================= */}

          {hidden ? (
            <motion.button
              key="hidden"
              initial={{
                opacity: 0,
                scale: 0.5,
                rotate: -30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.5,
                rotate: 30,
              }}
              whileHover={{
                scale: 1.1,
              }}
              whileTap={{
                scale: 0.9,
              }}
              onClick={() => setHidden(false)}
              className="
                relative
                w-16
                h-16
                rounded-full
                bg-[#111]
                border
                border-white/10
                shadow-[0_15px_50px_rgba(0,0,0,0.5)]
                flex
                items-center
                justify-center
                cursor-pointer
              "
              aria-label="Show music player"
            >
              {/* VINYL */}

              <motion.div
                animate={{
                  rotate: isPlaying ? 360 : 0,
                }}
                transition={{
                  duration: 4,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
                className="
                  w-12
                  h-12
                  rounded-full
                  bg-[#181818]
                  border
                  border-white/10
                  flex
                  items-center
                  justify-center
                "
              >
                <div
                  className="
                    absolute
                    w-5
                    h-5
                    rounded-full
                    bg-primary
                  "
                />

                <div
                  className="
                    absolute
                    w-1.5
                    h-1.5
                    rounded-full
                    bg-black
                  "
                />
              </motion.div>

              {/* PLAYING DOT */}

              {isPlaying && (
                <span
                  className="
                    absolute
                    top-1
                    right-1
                    w-2
                    h-2
                    rounded-full
                    bg-primary
                    shadow-[0_0_10px_rgba(255,255,255,0.4)]
                  "
                />
              )}
            </motion.button>
          ) : (
            /* =================================================
               VISIBLE PLAYER
            ================================================= */

            <motion.div
              key="visible"
              layout
              className="
                relative
                flex
                items-center
              "
            >
              {/* =================================================
                  VINYL RECORD
              ================================================= */}

              <motion.div
                animate={{
                  rotate: isPlaying ? 360 : 0,
                }}
                transition={{
                  duration: 5,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
                className="
                  absolute
                  -left-8
                  z-0
                  w-[82px]
                  h-[82px]
                  rounded-full
                  bg-[#151515]
                  border
                  border-white/10
                  shadow-2xl
                  flex
                  items-center
                  justify-center
                "
              >
                {/* GROOVES */}

                <div
                  className="
                    absolute
                    inset-[7px]
                    rounded-full
                    border
                    border-white/10
                  "
                />

                <div
                  className="
                    absolute
                    inset-[15px]
                    rounded-full
                    border
                    border-white/10
                  "
                />

                <div
                  className="
                    absolute
                    inset-[23px]
                    rounded-full
                    border
                    border-white/10
                  "
                />

                {/* LABEL */}

                <div
                  className="
                    w-7
                    h-7
                    rounded-full
                    bg-primary
                    flex
                    items-center
                    justify-center
                  "
                >
                  <div
                    className="
                      w-1.5
                      h-1.5
                      rounded-full
                      bg-black
                    "
                  />
                </div>
              </motion.div>

              {/* =================================================
                  MAIN PILL
              ================================================= */}

              <motion.div
                layout
                className="
                  relative
                  z-10
                  bg-[#111111]/95
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-full
                  shadow-[0_15px_50px_rgba(0,0,0,0.45)]
                  min-h-[66px]
                  pl-[60px]
                  pr-2
                  flex
                  items-center
                  gap-3
                "
              >
                {/* =================================================
                    SONG INFO
                ================================================= */}

                <button
                  onClick={() => setExpanded(!expanded)}
                  className="
                    text-left
                    min-w-[120px]
                    max-w-[160px]
                    outline-none
                  "
                >
                  <p
                    className="
                      text-[7px]
                      uppercase
                      tracking-[0.25em]
                      text-white/30
                      font-mono
                      mb-1
                    "
                  >
                    Now playing
                  </p>

                  <p
                    className="
                      text-sm
                      text-white
                      font-medium
                      truncate
                    "
                  >
                    {song.title}
                  </p>

                  <p
                    className="
                      text-[10px]
                      text-white/40
                      truncate
                    "
                  >
                    {song.artist}
                  </p>
                </button>

                {/* =================================================
                    CONTROLS
                ================================================= */}

                <div className="flex items-center gap-0.5">

                  {/* PREVIOUS */}

                  <button
                    onClick={previousSong}
                    className="
                      w-7
                      h-7
                      rounded-full
                      flex
                      items-center
                      justify-center
                      text-white/40
                      hover:text-white
                      transition
                      cursor-pointer
                    "
                    aria-label="Previous song"
                  >
                    ‹
                  </button>

                  {/* PLAY */}

                  <button
                    onClick={togglePlay}
                    className="
                      w-9
                      h-9
                      rounded-full
                      bg-primary
                      text-black
                      flex
                      items-center
                      justify-center
                      hover:scale-105
                      active:scale-95
                      transition
                      cursor-pointer
                    "
                    aria-label={
                      isPlaying
                        ? "Pause music"
                        : "Play music"
                    }
                  >
                    {isPlaying ? (
                      <span className="text-[10px]">
                        ❚❚
                      </span>
                    ) : (
                      <span className="text-[10px] ml-[2px]">
                        ▶
                      </span>
                    )}
                  </button>

                  {/* NEXT */}

                  <button
                    onClick={nextSong}
                    className="
                      w-7
                      h-7
                      rounded-full
                      flex
                      items-center
                      justify-center
                      text-white/40
                      hover:text-white
                      transition
                      cursor-pointer
                    "
                    aria-label="Next song"
                  >
                    ›
                  </button>
                </div>

                {/* =================================================
                    HIDE BUTTON
                ================================================= */}

                <button
                  onClick={() => setHidden(true)}
                  className="
                    w-6
                    h-6
                    rounded-full
                    flex
                    items-center
                    justify-center
                    text-white/20
                    hover:text-white
                    hover:bg-white/10
                    transition
                    cursor-pointer
                    ml-1
                  "
                  aria-label="Hide music player"
                  title="Hide player"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =====================================================
            EXPANDED TRACK LIST
        ===================================================== */}

        <AnimatePresence>
          {!hidden && expanded && (
            <motion.div
              initial={{
                opacity: 0,
                y: 10,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 10,
                scale: 0.96,
              }}
              className="
                absolute
                bottom-[78px]
                right-0
                w-[280px]
                rounded-2xl
                bg-[#111111]/95
                backdrop-blur-xl
                border
                border-white/10
                shadow-2xl
                p-3
                cursor-default
              "
              onPointerDown={(e) => e.stopPropagation()}
            >
              {/* HEADER */}

              <div
                className="
                  px-3
                  pt-2
                  pb-3
                  border-b
                  border-white/10
                "
              >
                <p
                  className="
                    text-[9px]
                    tracking-[0.3em]
                    uppercase
                    font-mono
                    text-white/30
                  "
                >
                  Personal soundtrack
                </p>
              </div>

              {/* TRACKS */}

              <div className="mt-2 space-y-1">

                {songs.map((item, index) => (
                  <button
                    key={item.title}
                    onClick={() => changeSong(index)}
                    className={`
                      w-full
                      flex
                      items-center
                      gap-3
                      rounded-xl
                      px-3
                      py-3
                      text-left
                      transition
                      cursor-pointer
                      ${
                        index === currentSong
                          ? "bg-white/10"
                          : "hover:bg-white/5"
                      }
                    `}
                  >
                    <span
                      className={`
                        font-mono
                        text-[9px]
                        w-5
                        ${
                          index === currentSong
                            ? "text-primary"
                            : "text-white/20"
                        }
                      `}
                    >
                      0{index + 1}
                    </span>

                    <div
                      className="
                        w-7
                        h-7
                        rounded-full
                        bg-[#191919]
                        border
                        border-white/10
                        flex
                        items-center
                        justify-center
                        shrink-0
                      "
                    >
                      <div
                        className="
                          w-2
                          h-2
                          rounded-full
                          bg-primary
                        "
                      />
                    </div>

                    <div className="min-w-0">
                      <p
                        className="
                          text-xs
                          text-white
                          truncate
                        "
                      >
                        {item.title}
                      </p>

                      <p
                        className="
                          text-[9px]
                          text-white/30
                          truncate
                        "
                      >
                        {item.artist}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              {/* PROGRESS */}

              <div className="px-3 pt-3">

                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  value={progress}
                  onChange={handleProgress}
                  className="
                    w-full
                    h-[2px]
                    accent-[var(--primary)]
                    cursor-pointer
                  "
                />

                <div
                  className="
                    flex
                    justify-between
                    mt-1
                    font-mono
                    text-[8px]
                    text-white/20
                  "
                >
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default VinylPlayer;