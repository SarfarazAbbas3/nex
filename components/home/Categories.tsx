"use client";

import { motion } from "framer-motion";

const categories = [
  {
    title: "SINGING",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "DANCE",
    image:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "GAMING",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "PHOTOGRAPHY",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Categories() {
  return (
    <section className="bg-black px-4 md:px-10 py-24">
      {/* TITLE */}
      <div className="mb-16">
        <p className="uppercase tracking-[0.4em] text-xs text-purple-400 mb-4">
          Explore Categories
        </p>

        <h2 className="text-white text-5xl md:text-8xl font-black leading-none">
          CHOOSE
          <br />
          YOUR VIBE
        </h2>
      </div>

      {/* PANELS */}
      <div className="flex flex-col md:flex-row gap-4 h-auto md:h-[700px]">
        {categories.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ flex: 2 }}
            transition={{ duration: 0.5 }}
            className="relative flex-1 overflow-hidden rounded-[40px] cursor-pointer group min-h-[300px]"
          >
            {/* IMAGE */}
            <img
              src={item.image}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-500" />

            {/* GLOW */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-purple-600/30 to-transparent" />

            {/* TITLE */}
            <div className="absolute bottom-8 left-8 z-20">
              <h3 className="text-white text-3xl md:text-5xl font-black">
                {item.title}
              </h3>

              <p className="text-white/70 mt-3 uppercase tracking-[0.3em] text-xs">
                Explore Talent
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}