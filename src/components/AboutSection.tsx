"use client";

import Image from "next/image";

const techSkills = [
  "Next.js",
  "React 19",
  "TypeScript",
  "GSAP",
  "Tailwind CSS v4",
  "Node.js",
  "Framer Motion",
  "Figma",
  "WebGL",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Arete — Freelance Creative Developer"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 md:py-32 bg-black text-white relative z-10"
    >
      {/* 2-Column Grid Layout */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* First Grid Item (Left): Portrait Image aligned with top */}
        <div className="lg:col-span-5 w-full">
          <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <Image
              src="/images/portrait.png"
              alt="Portrait of Arete — Freelance Creative Developer based in Accra, Ghana"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </div>

        {/* Second Grid Item (Right): Title, Subtitle, and Descriptions */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          {/* Section Label */}
          <span className="font-generalSans uppercase text-xs tracking-widest text-[#FFA600]">
            (About Me)
          </span>

          {/* About Me Main Title - Aligned with top of the image */}
          <h2 className="font-cabinetGrotesk font-medium uppercase text-white text-4xl sm:text-6xl lg:text-7xl leading-tight tracking-tighter">
            Designer, Developer, Creator /
          </h2>

          {/* Lead Headline */}
          <h3 className="font-generalSans text-lg sm:text-xl lg:text-2xl text-white/90 font-medium leading-relaxed">
            With a focus on design and development, I build experiences that resonate—seamlessly blending aesthetics and functionality to deliver meaningful results for users and businesses alike.
          </h3>

          {/* Detailed Paragraphs */}
          <div className="font-generalSans text-base sm:text-lg text-white/75 space-y-4 leading-relaxed border-t border-white/15 pt-6">
            <p>
              I craft immersive web experiences by blending design and development, ensuring every project feels intuitive and impactful. My approach is rooted in attention to detail and a deep passion for creating seamless digital interactions.
            </p>
            <p>
              When I'm not coding or designing, I'm exploring creative outlets like music, gaming, or experimenting with new tech.
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-4">
            <span className="font-generalSans text-xs uppercase tracking-widest text-white/50 block mb-3">
              Technologies & Tools
            </span>
            <div className="flex flex-wrap gap-2.5">
              {techSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 text-xs sm:text-sm font-generalSans text-white/90 hover:border-[#FFA600] hover:text-[#FFA600] transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
