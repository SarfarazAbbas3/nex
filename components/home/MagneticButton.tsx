"use client";

import { motion } from "framer-motion";

export default function MagneticButton() {
  return (
    <motion.button
      whileHover={{
        scale: 1.1,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="bg-purple-600 hover:bg-purple-500 transition-all duration-300 text-white px-10 py-5 rounded-full uppercase tracking-[0.3em] text-sm font-bold"
    >
      Upload Talent
    </motion.button>
  );
}