"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Music Artists",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Gaming Streamers",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Dance Creators",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function CreatorsSection() {
  return (
    <section className="relative min-h-screen bg-black py-32 px-6 md:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-24">
          <p className="uppercase tracking-[0.5em] text-xs text-purple-400 mb-6">
            Top Creators
          </p>

          <h2 className="text-5xl md:text-8xl font-black uppercase leading-none">
            TALENT
            <br />
            EVERYWHERE
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -20,
                scale: 1.03,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
              }}
              className="relative h-[550px] rounded-[40px] overflow-hidden group"
            >
              <img
                src={card.image}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-10 left-8 z-20">
                <p className="uppercase tracking-[0.4em] text-xs text-white/60 mb-4">
                  Featured Creator
                </p>

                <h3 className="text-4xl font-black uppercase">
                  {card.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}