"use client";

import Image from "next/image";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  yearTag: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "Working with Arete has been an incredible experience. Their creativity, technical expertise, & attention to detail consistently deliver outstanding results.",
    author: "Daniel Sammut",
    role: "Founder's Associate",
    company: "@Volup",
    yearTag: "Dev Design 2024",
    avatar: "/images/client-1.png",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      aria-label="Client Testimonials and Reviews"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 md:py-36 bg-black text-white border-t border-white/10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="font-generalSans text-xs uppercase tracking-widest text-white/50 block mb-2">
            (Testimonials)
          </span>
          <h2 className="font-cabinetGrotesk font-medium uppercase tracking-tighter text-white text-5xl md:text-8xl">
            Don't take my word for it /
          </h2>
        </div>
        <p className="font-generalSans text-white/70 max-w-md text-base md:text-lg mt-4 md:mt-0">
          Here's what my clients say about our collaboration. Their satisfaction and meeting expectations are my top priorities.
        </p>
      </div>

      {/* Testimonial Card */}
      <article className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 bg-[#090909] border border-white/10 rounded-2xl p-8 md:p-14 items-center">
        <div className="md:col-span-3 flex justify-center md:justify-start">
          <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-[#FFA600]">
            <Image
              src={testimonials[0].avatar}
              alt={`Client avatar of ${testimonials[0].author}, ${testimonials[0].role} at ${testimonials[0].company}`}
              fill
              className="object-cover"
              sizes="144px"
            />
          </div>
        </div>

        <div className="md:col-span-9 flex flex-col space-y-6">
          <span className="font-generalSans text-xs uppercase tracking-widest text-[#FFA600]">
            {testimonials[0].yearTag}
          </span>
          <blockquote className="font-cabinetGrotesk text-2xl md:text-4xl text-white font-medium leading-snug italic">
            “{testimonials[0].quote}”
          </blockquote>
          <div>
            <h3 className="font-cabinetGrotesk text-xl font-bold text-white">
              {testimonials[0].author}
            </h3>
            <p className="font-generalSans text-sm text-white/60">
              {testimonials[0].role} <span className="text-white/90">{testimonials[0].company}</span>
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}
