"use client";

import Image from "next/image";

const logos = [
  "/images/logo-1.png",
  "/images/logo-2.png",
  "/images/logo-3.png",
  "/images/logo-4.png",
  "/images/logo-5.png",
  "/images/logo-6.png",
  "/images/logo-7.png",
  "/images/logo-8.png",
  "/images/logo-9.png",
  "/images/logo-10.png",
];

export default function ClientsMarquee() {
  return (
    <section id="clients" className="py-12 md:py-20 bg-black overflow-hidden border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mb-8">
        <h2 className="text-white/70 text-base md:text-lg font-generalSans uppercase tracking-wider">
          My Esteemed Clients
        </h2>
      </div>

      {/* Marquee Track Container */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 md:gap-20 items-center">
          {/* Double array for seamless loop */}
          {[...logos, ...logos].map((logo, idx) => (
            <div
              key={idx}
              className="relative w-28 md:w-44 h-14 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer"
            >
              <Image
                src={logo}
                alt={`Client logo ${idx + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 112px, 176px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
