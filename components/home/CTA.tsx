"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-black py-40 px-6 md:px-20">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-purple-700/30 blur-[180px]" />

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-pink-500/20 blur-[150px]" />

      {/* FLOATING ORBS */}
      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute top-20 left-20 w-24 h-24 rounded-full bg-purple-500/30 blur-2xl"
      />

      <motion.div
        animate={{
          y: [0, 40, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-pink-500/20 blur-3xl"
      />

      {/* CONTENT */}
      <div className="relative z-20 max-w-6xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="uppercase tracking-[0.5em] text-xs text-purple-400 mb-8"
        >
          Your Future Starts Here
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-[4rem] md:text-[10rem] leading-[0.85] font-black uppercase"
        >
          START
          <br />
          YOUR
          <span className="text-purple-500"> JOURNEY</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-10 text-white/70 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed"
        >
          Upload your talent, build your audience, and become the creator
          everyone talks about.
        </motion.p>

        {/* BUTTON */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-14"
        >
          <button className="group relative overflow-hidden bg-purple-600 hover:bg-purple-500 transition-all duration-500 px-12 py-6 rounded-full uppercase tracking-[0.3em] text-sm font-bold">
            <span className="relative z-20">Upload Talent</span>

            <div className="absolute inset-0 scale-0 group-hover:scale-150 transition-all duration-700 bg-white/20 rounded-full" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}