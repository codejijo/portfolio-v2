"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen h-auto w-full overflow-hidden flex flex-col items-center justify-between bg-black">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover scale-105 opacity-70 z-0 pointer-events-none"
      >
        <source src="/video/hero-bg.webm" type="video/webm" />
        <source src="/video/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black z-0 pointer-events-none" />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full min-h-screen flex flex-col items-center justify-between py-24 sm:py-28 md:py-32 relative z-10">
        <div className="w-full flex-1 flex flex-col items-center justify-center my-auto">
          {/* Single H1 Title for Semantic HTML & SEO */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-cabinetGrotesk font-medium text-[3rem] sm:text-[4.8rem] md:text-[7rem] lg:text-[8.5rem] xl:text-[9.5rem] text-left leading-[0.9] uppercase tracking-tight text-white group cursor-pointer flex flex-col items-start my-6"
          >
            <span className="block lg:text-8xl text-transparent [-webkit-text-stroke:1px_white]">Creative</span>
            <span className="block font-black">
              Developer{" "}
              <span className="group-hover:text-[#FFA600] transition-colors duration-300">
                *
              </span>
            </span>
          </motion.h1>
        </div>

        {/* Bottom Hero Controls & Metadata Grid */}
        <div className="w-full flex justify-between gap-6 items-end pt-8">

          <div className="flex flex-col gap-2">
            <p className="font-generalSans font-medium text-white text-base md:text-lg max-w-[20rem] opacity-90 leading-snug">
              I help brands create unique & results-driven experiences within the modern web and mobile.
            </p>
            {/* <p className="font-generalSans font-medium text-white/70 text-sm md:text-base">
              Currently living in Accra, Ghana.
            </p> */}
          </div>

          <div className="flex flex-col items-center justify-center">
            <a
              href="#clients"
              className="group flex flex-col items-center gap-3 transition-transform hover:scale-105"
            >
              <div className="h-10 w-6 rounded-full border border-white/60 flex items-start justify-center p-1">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-1 h-2.5 bg-white rounded-full"
                />
              </div>
              <p className="uppercase font-generalSans text-white text-xs tracking-widest group-hover:text-[#FFA600] transition-colors">
                Scroll
              </p>
            </a>
          </div>

          {/* <div className="flex flex-col items-start md:items-end">
            <p className="font-generalSans uppercase font-medium text-white/70 text-xs md:text-sm tracking-wider">
              Available for work
            </p>
            <p className="font-cabinetGrotesk font-medium uppercase text-white text-4xl md:text-7xl lg:text-8xl tracking-tight">
              JUN '26
            </p>
          </div> */}
        </div>

        {/* Mobile Scroll Indicator */}
        {/* <a
          href="#clients"
          className="md:hidden mt-8 flex items-center gap-4 text-white hover:text-[#FFA600] transition-colors"
        >
          <div className="h-9 w-5 rounded-full border border-white flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
          </div>
          <p className="uppercase font-generalSans text-sm tracking-widest">Scroll</p>
        </a> */}
      </div>
    </section>
  );
}
