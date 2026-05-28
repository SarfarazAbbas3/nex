"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* GLOW */}
          <div className="absolute w-[500px] h-[500px] bg-purple-600/30 blur-[150px]" />

          {/* TEXT */}
          <motion.h1
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              duration: 1,
            }}
            className="text-white text-5xl md:text-8xl font-black uppercase tracking-[0.3em] relative z-20"
          >
            TalentX
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}