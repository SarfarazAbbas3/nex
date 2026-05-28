"use client";

import Marquee from "react-fast-marquee";

const creators = [
  {
    name: "Ayesha Khan",
    role: "Singer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Ali Raza",
    role: "Photographer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Zain Malik",
    role: "Gamer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Sara Noor",
    role: "Dancer",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Hamza Ali",
    role: "Video Editor",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Creators() {
  return (
    <section className="bg-black py-20 overflow-hidden">
      {/* TITLE */}
      <div className="px-6 md:px-20 mb-14">
        <p className="uppercase tracking-[0.4em] text-xs text-purple-400 mb-4">
          Trending Creators
        </p>

        <h2 className="text-5xl md:text-7xl text-white font-black leading-none">
          DISCOVER
          <br />
          TALENT
        </h2>
      </div>

      {/* MARQUEE */}
      <Marquee speed={60} pauseOnHover gradient={false}>
        {creators.map((creator, index) => (
          <div
            key={index}
            className="group relative mx-5 w-[300px] h-[420px] rounded-[35px] overflow-hidden bg-zinc-900 border border-white/10"
          >
            {/* IMAGE */}
            <img
              src={creator.image}
              className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            {/* CONTENT */}
            <div className="absolute bottom-0 p-6">
              <p className="text-white/60 uppercase tracking-[0.3em] text-xs mb-2">
                {creator.role}
              </p>

              <h3 className="text-white text-3xl font-bold">
                {creator.name}
              </h3>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
} 