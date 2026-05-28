"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();

  const scale = useTransform(scrollY, [0, 100], [1, 0.92]);
  const y = useTransform(scrollY, [0, 100], [0, -5]);
  const opacity = useTransform(scrollY, [0, 100], [0.8, 1]);

  return (
    <motion.nav
      style={{ scale, y, opacity }}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-12 py-5"
    >
      <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-full px-6 md:px-10 py-4 flex items-center justify-between shadow-[0_10px_40px_rgba(0,0,0,0.3)]">

        {/* LOGO */}
        <h1 className="text-white text-lg md:text-2xl font-black uppercase tracking-[0.35em]">
          TalentX
        </h1>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-8">
          {["Explore", "Creators", "Categories", "Upload"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative text-white/60 hover:text-white text-xs uppercase tracking-[0.25em] transition-all duration-300 group"
            >
              {item}

              {/* UNDERLINE */}
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-full uppercase tracking-[0.25em] text-[11px] font-semibold shadow-lg shadow-purple-500/20"
        >
          Join Now
        </motion.button>
      </div>
    </motion.nav>
  );
}