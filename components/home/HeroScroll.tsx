"use client";

import FloatingStats from "./FloatingStats";
import Spotlight from "./Spotlight";
import CreatorsSection from "./CreatorsSection";
import Navbar from "./Navbar";
import Marquee from "./Marquee";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const creators = [
  {
    title: "Singers",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Gamers",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Dancers",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Creators",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function HeroScroll() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // HERO ANIMATION
      gsap.to(".hero-content", {
        scale: 0.7,
        opacity: 0,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=1800",
          scrub: true,
          pin: true,
        },
      });

      // VIDEO ZOOM
      gsap.to(".hero-video", {
        scale: 1.4,
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=1800",
          scrub: true,
        },
      });

      // TEXT REVEAL
      gsap.from(".reveal-text", {
        y: 250,
        opacity: 0,
        scrollTrigger: {
          trigger: ".scene-2",
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
      });

      // HORIZONTAL SCROLL
      const horizontalSection = document.querySelector(
        ".horizontal-track"
      ) as HTMLElement;

      if (horizontalSection) {
        gsap.to(horizontalSection, {
          x: () => -(horizontalSection.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: ".horizontal-wrapper",
            start: "top top",
            end: () => `+=${horizontalSection.scrollWidth}`,
            scrub: true,
            pin: true,
          },
        });
      }

      // FINAL TEXT
      gsap.from(".final-text", {
        scale: 0.5,
        opacity: 0,
        scrollTrigger: {
          trigger: ".final-section",
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={container}
      className="bg-black text-white overflow-hidden"
    >
      {/* SPOTLIGHT */}
      <Spotlight />

      {/* HERO */}
      <section className="hero relative h-screen overflow-hidden">
        {/* VIDEO */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* GLOW */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-purple-600/20 blur-[180px] z-10" />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* NAVBAR */}
        <Navbar />

        {/* HERO CONTENT */}
        <div className="hero-content relative z-20 h-screen flex flex-col items-center justify-center text-center px-6">
          <p className="uppercase tracking-[0.5em] text-xs text-purple-400 mb-6">
            Cinematic Talent Platform
          </p>

          <h1 className="text-[4rem] md:text-[11rem] font-black leading-[0.85] uppercase">
            SHOW
            <br />
            YOUR
            <span className="text-purple-500"> TALENT</span>
          </h1>

          <p className="mt-10 max-w-2xl text-white/70 text-lg md:text-2xl">
            Upload your creativity. Build audience. Become unforgettable.
          </p>
        </div>
      </section>

      {/* SECOND SECTION */}
      <section className="scene-2 min-h-screen bg-black flex items-center justify-center px-6">
        <div className="reveal-text text-center max-w-6xl">
          <p className="uppercase tracking-[0.5em] text-xs text-purple-400 mb-8">
            Every Creator Matters
          </p>

          <h2 className="text-5xl md:text-8xl font-black leading-none">
            YOUR CONTENT
            <br />
            CAN CHANGE
            <br />
            YOUR LIFE
          </h2>
        </div>
      </section>

      {/* HORIZONTAL SCROLL */}
      <section className="horizontal-wrapper relative h-screen overflow-hidden bg-black">
        <div className="horizontal-track flex h-full">
          {creators.map((creator, index) => (
            <div
              key={index}
              className="min-w-screen h-screen flex items-center justify-center px-10 shrink-0"
            >
              <div className="relative w-full h-[80vh] rounded-[40px] overflow-hidden">
                <img
                  src={creator.image}
                  alt={creator.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute bottom-10 left-10 z-20">
                  <p className="uppercase tracking-[0.4em] text-xs text-white/60 mb-4">
                    Trending Talent
                  </p>

                  <h3 className="text-5xl md:text-8xl font-black uppercase">
                    {creator.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CREATORS */}
      <CreatorsSection />

      {/* FLOATING STATS */}
      <FloatingStats />

      {/* MARQUEE */}
      <Marquee />

      {/* FINAL CTA */}
      <section className="final-section relative h-screen flex items-center justify-center bg-black overflow-hidden">
        <div className="absolute w-[700px] h-[700px] bg-purple-600/20 blur-[180px]" />

        <div className="final-text relative z-20 text-center px-6">
          <p className="uppercase tracking-[0.5em] text-xs text-purple-400 mb-8">
            Start Your Journey
          </p>

          <h2 className="text-[4rem] md:text-[10rem] font-black leading-[0.85] uppercase">
            UPLOAD
            <br />
            YOUR
            <span className="text-purple-500"> TALENT</span>
          </h2>

          <button className="mt-12 bg-purple-600 hover:bg-purple-500 transition-all duration-300 px-10 py-5 rounded-full uppercase tracking-[0.3em] text-sm font-bold">
            Join Now
          </button>
        </div>
      </section>
    </main>
  );
}