"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import { FaArrowRight } from "react-icons/fa";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

export default function Home() {
  const loadingText = "NEXLIO";

  useEffect(() => {
    let lenis: any = null;
    let gsap: any = null;
    let ScrollTrigger: any = null;

    const init = async () => {
      // Dynamically import DOM-dependent libraries to avoid SSR issues
      const gsapModule = await import("gsap");
      gsap = gsapModule.default || gsapModule;
      const scrollModule = await import("gsap/ScrollTrigger");
      ScrollTrigger = scrollModule.ScrollTrigger || scrollModule.default || scrollModule;
      gsap.registerPlugin(ScrollTrigger);

      const SplitType = (await import("split-type")).default;
      const Lenis = (await import("lenis")).default;

      // LOADER
      const tl = gsap.timeline();

      tl.from(".loader-char", {
        y: 200,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4.out",
      });

      tl.to(".loader", {
        y: "-100%",
        duration: 1.2,
        ease: "power4.inOut",
        delay: 0.5,
      });

      // LENIS
      lenis = new Lenis({
        duration: 1.4,
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      // SPLIT TEXT
      const heroText = new SplitType(".hero-title", {
        types: "chars",
      });

      gsap.from(heroText.chars, {
        y: 180,
        opacity: 0,
        stagger: 0.03,
        duration: 1,
        ease: "power4.out",
      });

      // REVEAL ANIMATION
      gsap.utils.toArray(".reveal").forEach((item: any) => {
        gsap.from(item, {
          y: 120,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });

      // SECTION ANIMATION
      gsap.utils.toArray(".section").forEach((section: any) => {
        gsap.from(section, {
          opacity: 0,
          scale: 0.95,
          duration: 1.5,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });
      });

      // HORIZONTAL SCROLL
      const sections = gsap.utils.toArray(".panel");

      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".horizontal",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: "+=5000",
        },
      });

      // MOUSE FOLLOWER
      const cursor = document.querySelector(".cursor");

      window.addEventListener("mousemove", (e) => {
        document.querySelectorAll<HTMLElement>(".glow-card").forEach((card: HTMLElement) => {
          card.addEventListener("mousemove", (ev: any) => {
            const rect = card.getBoundingClientRect();

            const x = ev.clientX - rect.left;
            const y = ev.clientY - rect.top;

            card.style.setProperty("--x", `${x}px`);
            card.style.setProperty("--y", `${y}px`);
          });
        });

        if (cursor) {
          gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3,
          });
        }
      });

      // FLOATING CARDS
      gsap.to(".float-card", {
        y: -30,
        repeat: -1,
        yoyo: true,
        duration: 2,
        ease: "sine.inOut",
        stagger: 0.2,
      });

      // BLUR ON SCROLL
      gsap.to(".blur-section", {
        filter: "blur(10px)",
        scrollTrigger: {
          trigger: ".blur-section",
          scrub: true,
          start: "top center",
          end: "bottom top",
        },
      });

      // SCROLL LINE LOOP
      gsap.to(".scroll-line", {
        y: 100,
        repeat: -1,
        duration: 1.5,
        ease: "power2.inOut",
      });
    };

    init();

    return () => {
      if (lenis) lenis.destroy();
      try {
        if (ScrollTrigger && ScrollTrigger.getAll) {
          ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
        }
      } catch (e) {
        /* ignore cleanup errors */
      }
    };
  }, []);

  return (
    <>
      {/* LOADER */}
      <div className="loader fixed inset-0 bg-black z-[99999] flex items-center justify-center overflow-hidden">
        <div className="flex text-[14vw] font-black uppercase">
          {loadingText.split("").map((char, index) => (
            <span key={index} className="loader-char">
              {char}
            </span>
          ))}
        </div>
      </div>

      <main className="bg-black text-white overflow-hidden">
        {/* NAVBAR */}
<nav className="glass-nav fixed top-0 left-0 w-full z-[9999] px-6 md:px-12 py-5 flex items-center justify-between">
  <h2 className="text-2xl font-black uppercase">
    Nexlio
  </h2>

  <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[3px]">
    <a href="#">Home</a>
    <a href="#">Services</a>
    <a href="#">Work</a>
    <a href="#">Contact</a>
  </div>
</nav>

        {/* CURSOR */}
        <div className="cursor fixed top-0 left-0 w-8 h-8 rounded-full bg-white mix-blend-difference pointer-events-none z-[999]" />

        {/* ORBS */}
        <div className="orb orb1" />
        <div className="orb orb2" />

        {/* HERO */}
       {/* HERO */}
<section className="relative h-screen overflow-hidden flex items-center justify-center">
  {/* VIDEO */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute inset-0 w-full h-full object-cover scale-110"
  >
    <source
      src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-city-1173-large.mp4"
      type="video/mp4"
    />
  </video>

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/60" />

  {/* GRADIENT */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />

  {/* NOISE */}
  <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

  {/* CONTENT */}
  <div className="relative z-20 text-center px-6">
    <p className="uppercase tracking-[6px] text-sm text-gray-300 mb-6 reveal">
      Creative Digital Agency
    </p>

    <h1 className="hero-title text-[18vw] uppercase font-black leading-none text-white drop-shadow-[0_0_60px_rgba(255,255,255,0.3)]">
      NEXLIO
    </h1>

    <p className="reveal mt-8 text-xl md:text-3xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
      We create cinematic websites, luxury branding,
      immersive visuals, and high-converting digital experiences.
    </p>

    <div className="mt-12 flex flex-wrap justify-center gap-6">
      <button className="px-10 py-5 bg-white text-black rounded-full text-lg font-bold hover:scale-110 transition-all duration-500">
        Start Project
      </button>

      <button className="px-10 py-5 border border-white/20 backdrop-blur-xl rounded-full text-lg font-bold hover:bg-white hover:text-black transition-all duration-500">
        View Work
      </button>
    </div>
  </div>

  {/* SCROLL INDICATOR */}
  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
    <div className="w-[2px] h-24 bg-white/20 relative overflow-hidden">
      <div className="scroll-line absolute top-0 left-0 w-full h-10 bg-white" />
    </div>
  </div>
</section>
        {/* MARQUEE */}
        <section className="section py-16 border-y border-white/10 overflow-hidden">
          <div className="marquee flex whitespace-nowrap">
            <div className="animate-marquee flex gap-20 text-5xl md:text-8xl font-black uppercase">
              <span>Web Development</span>
              <span>Branding</span>
              <span>Video Editing</span>
              <span>Marketing</span>
              <span>Content Creation</span>
              <span>Vector Art</span>
              <span>Web Development</span>
              <span>Branding</span>
              <span>Video Editing</span>
            </div>
          </div>
        </section>

        {/* FLOATING CARDS */}
        {/* SERVICES */}
<section className="section py-40 px-6 md:px-20">
  <div className="mb-24">
    <p className="uppercase tracking-[5px] text-sm text-gray-400 mb-6">
      Services
    </p>

    <h2 className="text-6xl md:text-[8vw] font-black leading-none">
      WHAT
      <br />
      WE DO
    </h2>
  </div>

  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
    {/* CARD 1 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          Web Development
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          Premium cinematic websites with modern interaction and smooth animations.
        </p>
      </div>
    </div>

    {/* CARD 2 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2064"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          Branding
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          Luxury brand identities, logos, and premium visual systems.
        </p>
      </div>
    </div>

    {/* CARD 3 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://plus.unsplash.com/premium_photo-1679079456083-9f288e224e96?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          Video Editing
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          Viral reels, cinematic editing, motion graphics, and luxury production.
        </p>
      </div>
    </div>

    {/* CARD 4 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=2074"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          Digital Marketing
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          High-performance growth campaigns and audience targeting systems.
        </p>
      </div>
    </div>

    {/* CARD 5 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=2069"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          App Development
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          Fast modern mobile applications with premium user experience.
        </p>
      </div>
    </div>

    {/* CARD 6 */}
    <div className="float-card glow-card rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">
      <img
        src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070"
        className="w-full h-[300px] object-cover"
      />

      <div className="p-10">
        <h2 className="text-4xl font-black">
          Content Creation
        </h2>

        <p className="mt-6 text-gray-400 leading-8">
          Social media visuals, viral content systems, and premium storytelling.
        </p>
      </div>
    </div>
  </div>
</section>

        {/* 3D SECTION */}
        <section className="relative h-screen overflow-hidden bg-black flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black z-10" />

          <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />

          <div className="absolute z-20 text-center px-6">
            <h2 className="text-[10vw] leading-none font-black">
              FUTURE
              <br />
              EXPERIENCE
            </h2>

            <p className="mt-8 text-xl text-gray-300">
              Interactive 3D Digital Storytelling
            </p>
          </div>
        </section>

        {/* HUGE TEXT */}
        <section className="section blur-section py-40 text-center px-6">
          <h2 className="reveal text-[10vw] leading-none font-black">
            WE CREATE
            <br />
            IMMERSIVE
            <br />
            EXPERIENCES
          </h2>
        </section>

        {/* HORIZONTAL */}
        <section className="horizontal flex h-screen">
          <div className="panel min-w-full h-screen bg-zinc-900 flex items-center justify-center">
            <h2 className="text-[12vw] font-black">WEB</h2>
          </div>

          <div className="panel min-w-full h-screen bg-purple-700 flex items-center justify-center">
            <h2 className="text-[12vw] font-black">BRAND</h2>
          </div>

          <div className="panel min-w-full h-screen bg-cyan-700 flex items-center justify-center">
            <h2 className="text-[12vw] font-black">CONTENT</h2>
          </div>

          <div className="panel min-w-full h-screen bg-orange-600 flex items-center justify-center">
            <h2 className="text-[12vw] font-black">GROWTH</h2>
          </div>
        </section>

        {/* VELOCITY TEXT */}
        <section className="section py-40 overflow-hidden">
          <div className="relative overflow-hidden">
            <div className="velocity animate-marquee inline-flex whitespace-nowrap text-[12vw] font-black uppercase opacity-10">
              <span className="mr-20">Nexlio — Creative Agency — Cinematic Experience — Modern Branding —</span>
              <span className="mr-20">Nexlio — Creative Agency — Cinematic Experience — Modern Branding —</span>
            </div>
          </div>
        </section>

        {/* FINAL */}
        <section className="section h-screen flex items-center justify-center text-center px-6">
          <div>
            <h2 className="text-[10vw] leading-none font-black reveal">
              LET'S
              <br />
              BUILD
              <br />
              SOMETHING
              <br />
              MASSIVE
            </h2>

            <button className="mt-12 inline-flex items-center gap-4 px-10 py-5 bg-white text-black rounded-full text-xl font-bold hover:scale-110 transition-all duration-500">
              Contact Us
              <FaArrowRight />
            </button>
          </div>
        </section>
      </main>
    </>
  );
}