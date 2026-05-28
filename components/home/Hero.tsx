"use client";

import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black text-white">
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-dj-playing-music-at-a-party-1564844252167?download=1080p"
          type="video/mp4"
        />
      </video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      {/* GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-600/30 blur-[150px]" />

      {/* CONTENT */}
      <div className="relative z-20 h-full flex flex-col justify-center px-6 md:px-20">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="uppercase tracking-[0.5em] text-xs text-white/60 mb-6"
        >
          The Future Of Creators
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 120 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-[4rem] md:text-[10rem] leading-[0.85] font-black uppercase max-w-6xl"
        >
          SHOW
          <br />
          YOUR
          <span className="text-purple-500"> TALENT</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-8 text-white/70 max-w-2xl text-lg md:text-2xl leading-relaxed"
        >
          Upload performances, build your audience, and become the next creator
          the world watches.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col md:flex-row gap-6 mt-12"
        >
          <button className="bg-purple-600 hover:bg-purple-500 transition-all duration-300 px-10 py-5 rounded-full text-sm uppercase tracking-[0.3em] font-semibold">
            Upload Talent
          </button>

          <button className="border border-white/30 hover:bg-white hover:text-black transition-all duration-300 px-10 py-5 rounded-full text-sm uppercase tracking-[0.3em] font-semibold flex items-center gap-4 justify-center">
            <FaPlay />
            Watch Creators
          </button>
        </motion.div>
      </div>

      {/* SCROLL TEXT */}
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 uppercase tracking-[0.4em] text-xs"
      >
        Scroll To Explore
      </motion.div>
    </section>
  );
}