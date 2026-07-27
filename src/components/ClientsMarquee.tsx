"use client";

import Image from "next/image";

const logos = [
  { src: "/images/logo-1.png", name: "Partner Company 1" },
  { src: "/images/logo-2.png", name: "Partner Company 2" },
  { src: "/images/logo-3.png", name: "Partner Company 3" },
  { src: "/images/logo-4.png", name: "Partner Company 4" },
  { src: "/images/logo-5.png", name: "Partner Company 5" },
  { src: "/images/logo-6.png", name: "Partner Company 6" },
  { src: "/images/logo-7.png", name: "Partner Company 7" },
  { src: "/images/logo-8.png", name: "Partner Company 8" },
  { src: "/images/logo-9.png", name: "Partner Company 9" },
  { src: "/images/logo-10.png", name: "Partner Company 10" },
];

export default function ClientsMarquee() {
  return (
    <section
      id="clients"
      aria-label="My Esteemed Clients"
      className="py-12 md:py-20 bg-black overflow-hidden border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mb-8">
        <h2 className="text-white/70 text-base md:text-lg font-generalSans uppercase tracking-wider">
          My Esteemed Clients
        </h2>
      </div>

      {/* Marquee Track Container */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 md:gap-20 items-center">
          {/* Double array for seamless infinite loop */}
          {[...logos, ...logos].map((logo, idx) => (
            <div
              key={idx}
              className="relative w-28 md:w-44 h-14 flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} logo — client of Arete`}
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
