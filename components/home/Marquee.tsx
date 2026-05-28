"use client";

import { motion } from "framer-motion";

const items = [
  "SINGERS",
  "DANCERS",
  "RAPPERS",
  "ARTISTS",
  "GAMERS",
  "EDITORS",
  "CREATORS",
  "STREAMERS",
  "INFLUENCERS",
];

export default function Marquee() {
  return (
    <section className="relative overflow-hidden py-16 bg-black border-y border-white/10">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-16 whitespace-nowrap"
      >
        {[...items, ...items].map((item, index) => (
          <div
            key={index}
            className="text-4xl md:text-7xl font-black uppercase text-white/10 tracking-[0.3em]"
          >
            {item}
          </div>
        ))}
      </motion.div>
    </section>
  );
}