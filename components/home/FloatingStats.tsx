"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "12M+",
    text: "Views Generated",
  },
  {
    number: "80K+",
    text: "Creators Joined",
  },
  {
    number: "240+",
    text: "Talent Categories",
  },
];

export default function FloatingStats() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="grid md:grid-cols-3 gap-8">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 120, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -15,
                scale: 1.03,
              }}
              className="relative backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[40px] p-12 overflow-hidden"
            >
              {/* glow */}
              <div className="absolute inset-0 bg-purple-500/10 opacity-0 hover:opacity-100 transition-all duration-500" />

              <h2 className="text-6xl md:text-7xl font-black mb-4 relative z-20">
                {item.number}
              </h2>

              <p className="uppercase tracking-[0.3em] text-sm text-white/60 relative z-20">
                {item.text}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}