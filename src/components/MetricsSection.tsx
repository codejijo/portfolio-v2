"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function MetricsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const expRef = useRef<HTMLSpanElement>(null);
  const rolesRef = useRef<HTMLSpanElement>(null);
  const productsRef = useRef<HTMLSpanElement>(null);
  const qualityRef = useRef<HTMLSpanElement>(null);
  const convRef = useRef<HTMLSpanElement>(null);
  const revRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = [
        { ref: expRef, end: 5 },
        { ref: rolesRef, end: 3 },
        { ref: productsRef, end: 12 },
        { ref: qualityRef, end: 100 },
        { ref: convRef, end: 3 },
        { ref: revRef, end: 500 },
      ];

      counters.forEach(({ ref, end }) => {
        if (!ref.current) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: end,
          duration: 2.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            if (ref.current) {
              ref.current.innerText = Math.floor(obj.val).toString();
            }
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Experience & Impact Statistics"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 md:py-36 bg-black text-white"
    >
      {/* Block 1: Experience */}
      <div className="flex flex-col md:flex-row items-start justify-between w-full border-b border-white/10 pb-16">
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-white/60 uppercase font-generalSans text-lg md:text-xl font-medium">
            (Experience)
          </h2>
        </div>
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-8">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Years Of Experience
            </h3>
            <div className="flex items-baseline text-6xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span ref={expRef}>0</span>
              <span className="text-[#FFA600]">+</span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Full-Time Roles
            </h3>
            <div className="flex items-baseline text-6xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span ref={rolesRef}>0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: As For Now */}
      <div className="flex flex-col md:flex-row items-start justify-between w-full border-b border-white/10 py-16">
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-white/60 uppercase font-generalSans text-lg md:text-xl font-medium">
            (As For Now)
          </h2>
        </div>
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-8">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Products Launched
            </h3>
            <div className="flex items-baseline text-6xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span ref={productsRef}>0</span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Quality Work
            </h3>
            <div className="flex items-baseline text-6xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span ref={qualityRef}>0</span>
              <span className="text-3xl md:text-5xl">%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Block 3: Impact Created */}
      <div className="flex flex-col md:flex-row items-start justify-between w-full pt-16">
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-white/60 uppercase font-generalSans text-lg md:text-xl font-medium">
            (Impact Created)
          </h2>
        </div>
        <div className="w-full md:w-1/2 grid grid-cols-2 gap-8">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Higher Conversion
            </h3>
            <div className="flex items-baseline text-6xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span ref={convRef}>0</span>
              <span className="text-[#FFA600]">X</span>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-white font-generalSans font-medium text-lg md:text-2xl">
              Revenue Growth
            </h3>
            <div className="flex items-baseline text-5xl md:text-8xl lg:text-9xl font-cabinetGrotesk font-medium tracking-tighter">
              <span className="mr-1">$</span>
              <span ref={revRef}>0</span>
              <span className="text-2xl md:text-4xl">K+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
