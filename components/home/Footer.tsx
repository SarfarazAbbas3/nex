"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 px-6 md:px-20 py-24 overflow-hidden">

      {/* GLOW (SLOW FLOAT) */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-purple-700/20 blur-[140px]"
      />

      <div className="relative z-20 grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="uppercase tracking-[0.4em] text-xs text-purple-400 mb-6">
            TalentX Platform
          </p>

          <h2 className="text-white text-5xl md:text-7xl font-black leading-[0.9]">
            CREATE <br />
            YOUR <span className="text-purple-500">FUTURE</span>
          </h2>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col justify-between"
        >
          <p className="text-white/60 text-lg leading-relaxed max-w-xl">
            The next generation creator platform for performers, artists,
            gamers, editors, singers, and digital talent.
          </p>

          {/* SOCIALS */}
          <div className="flex gap-6 mt-10">
            {[
              { icon: <FaInstagram /> },
              { icon: <FaYoutube /> },
              { icon: <FaTiktok /> },
            ].map((item, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{
                  scale: 1.15,
                  y: -3,
                }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white bg-white/5 hover:bg-purple-600/80 transition-all duration-300 backdrop-blur-md"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}