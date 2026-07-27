"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";

interface ServiceCard {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  altText: string;
  items: { num: string; title: string; content: string }[];
}

const servicesData: ServiceCard[] = [
  {
    id: "app-design",
    number: "01",
    title: "App Design",
    description:
      "Frustrated with websites that don't reflect your brand or drive growth? I craft premium web experiences that captivate and help you focus on growing your business.",
    image: "/images/1.png",
    altText: "App Design UI/UX showcase mockup preview by Arete",
    items: [
      {
        num: "01",
        title: "UX Design",
        content: "User-centric interface research, wireframing, and design systems for intuitive user journeys.",
      },
      {
        num: "02",
        title: "iOS & Android",
        content: "Native mobile application designs tailored to platform guidelines and human interface standards.",
      },
      {
        num: "03",
        title: "Cross-Platform",
        content: "Unified UI/UX solutions that work seamlessly across desktop, web, and mobile screen sizes.",
      },
    ],
  },
  {
    id: "web-design",
    number: "02",
    title: "Web Design",
    description:
      "Transforming complex ideas into sleek, interactive web interfaces that engage visitors and turn clicks into loyal customers.",
    image: "/images/5.png",
    altText: "Responsive Web Design project mockup preview by Arete",
    items: [
      {
        num: "01",
        title: "Responsive Design",
        content: "Fluid responsive layouts engineered for flawless viewing across mobile, tablet, and ultra-wide displays.",
      },
      {
        num: "02",
        title: "Wireframing",
        content: "High-fidelity prototypes and architectural wireframes to validate concepts early.",
      },
      {
        num: "03",
        title: "UX Writing",
        content: "Clear, persuasive microcopy that guides users naturally through your web application.",
      },
      {
        num: "04",
        title: "CRO",
        content: "Conversion rate optimization strategies that convert passive visitors into active buyers.",
      },
    ],
  },
  {
    id: "web-development",
    number: "03",
    title: "Web Development",
    description:
      "Building hyper-fast, scalable web applications powered by modern technologies like Next.js, React, GSAP, and Tailwind.",
    image: "/images/3.png",
    altText: "High-performance Web Development showcase by Arete",
    items: [
      {
        num: "01",
        title: "Motion & Animations",
        content: "High-performance GSAP ScrollTrigger timeline animations and interactive micro-interactions.",
      },
      {
        num: "02",
        title: "CMS Integration",
        content: "Headless CMS architectures enabling easy content management for marketing teams.",
      },
      {
        num: "03",
        title: "Real-time Dashboards",
        content: "Interactive data visualization panels with real-time state updates and web sockets.",
      },
      {
        num: "04",
        title: "Web Apps",
        content: "Full-stack React & Next.js applications engineered for speed, security, and scalability.",
      },
    ],
  },
  {
    id: "seo",
    number: "04",
    title: "SEO Optimization",
    description:
      "Maximizing search visibility and organic reach with technical optimizations, semantic structure, and speed performance.",
    image: "/images/4.png",
    altText: "Technical SEO and performance auditing showcase by Arete",
    items: [
      {
        num: "01",
        title: "Technical SEO",
        content: "Schema markup, site speed optimization, and Core Web Vitals performance tuning.",
      },
      {
        num: "02",
        title: "On-page Optimization",
        content: "Semantic HTML hierarchy, meta tag strategies, and keyword-aligned page architecture.",
      },
      {
        num: "03",
        title: "Audits & Analysis",
        content: "In-depth performance auditing and SEO tracking metrics for continuous growth.",
      },
    ],
  },
];

export default function ServicesSection() {
  const [openItems, setOpenItems] = useState<{ [key: string]: string | null }>({});

  const toggleAccordion = (cardId: string, itemIdx: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [cardId]: prev[cardId] === itemIdx ? null : itemIdx,
    }));
  };

  return (
    <section
      id="services"
      aria-label="Services Offered"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 bg-black text-white relative"
    >
      {/* Header */}
      <div className="w-full flex flex-col items-start mb-20">
        <h2 className="font-cabinetGrotesk font-medium uppercase tracking-tighter text-white text-6xl md:text-9xl leading-[0.85]">
          How can I help you /
        </h2>
        <div className="flex flex-col w-full items-end mt-8 mb-8">
          <div className="flex items-start w-fit gap-12 md:gap-20">
            <span className="font-generalSans uppercase text-lg md:text-xl text-white/70 whitespace-nowrap">
              (Services)
            </span>
            <p className="font-generalSans max-w-xl text-lg md:text-xl text-white/90">
              Frustrated with websites that don't reflect your brand or drive growth? I craft premium web experiences that captivate and help you focus on growing your business.
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Stacking Cards Container */}
      <div className="relative w-full space-y-12">
        {servicesData.map((card, cardIdx) => (
          <article
            key={card.id}
            style={{ top: `${80 + cardIdx * 20}px` }}
            className="sticky flex w-full flex-col justify-between p-6 md:p-12 bg-[#080808] border-t border-white/20 rounded-2xl min-h-[680px] shadow-2xl transition-transform"
          >
            {/* Card Content Grid */}
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-start relative z-10">
              {/* Left Column: Image preview */}
              <div className="md:col-span-5 relative h-[280px] md:h-[480px] w-full rounded-2xl overflow-hidden border border-white/10 group">
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-[#2577FF]/60 opacity-0 group-hover:opacity-100 z-10 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-6 py-2.5 rounded-full bg-white text-black font-generalSans font-medium text-sm hover:bg-[#FFA600] hover:text-white transition-colors cursor-pointer shadow-lg">
                    View Projects
                  </button>
                </div>
                <Image
                  src={card.image}
                  alt={card.altText}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>

              {/* Right Column: Title & Sub-Services Accordion */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-4xl md:text-6xl font-medium text-white/80 font-cabinetGrotesk uppercase">
                      ({card.number})
                    </span>
                    {/* Spinning Star Icon */}
                    <div className="scale-125">
                      <svg
                        className="animate-spin text-[#0096FA]"
                        width="24"
                        height="24"
                        viewBox="0 0 18 17"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M15.138 15.0048L12.615 16.834L8.19974 11.0942L8.76742 8.82347L11.0381 9.07577L15.138 15.0048ZM9.27202 11.0942L4.91985 16.7709L2.33377 14.9417L6.43364 9.01269L8.76742 8.82347L9.27202 11.0942ZM8.76742 8.82347L6.81209 10.0219L0 7.62504L0.946124 4.59745L7.82129 6.67892L8.76742 8.82347ZM10.5335 7.30967L8.76742 8.82347L7.06439 7.30967L7.25362 0.119141H10.3443L10.5335 7.30967ZM17.5348 7.68812L10.7858 10.085L8.76742 8.82347L9.71354 6.74199L16.5887 4.66052L17.5348 7.68812Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>

                  <h3 className="text-5xl md:text-7xl lg:text-8xl tracking-tighter font-medium text-white uppercase font-cabinetGrotesk mt-2 mb-4">
                    {card.title}
                  </h3>
                  <p className="mb-6 max-w-xl text-white/70 text-base md:text-lg font-generalSans font-medium">
                    {card.description}
                  </p>

                  <a href="#portfolio" className="inline-block mb-8">
                    <button className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-2.5 text-sm font-medium font-generalSans hover:bg-[#FFA600] hover:text-white transition-colors cursor-pointer">
                      Learn More
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </a>

                  {/* Sub-services Accordions */}
                  <div className="w-full border-t border-white/20">
                    {card.items.map((item) => {
                      const isOpen = openItems[card.id] === item.num;
                      return (
                        <div key={item.num} className="border-b border-white/20">
                          <button
                            onClick={() => toggleAccordion(card.id, item.num)}
                            className="w-full flex items-center justify-between py-4 text-left font-cabinetGrotesk uppercase text-2xl md:text-4xl text-white font-medium hover:text-[#FFA600] transition-colors cursor-pointer"
                            aria-expanded={isOpen}
                          >
                            <div className="flex items-center gap-4">
                              <span className="text-xl md:text-2xl text-white/50">{item.num}.</span>
                              <span>{item.title}</span>
                            </div>
                            <ArrowDown
                              className={`w-5 h-5 transition-transform duration-300 ${
                                isOpen ? "rotate-180 text-[#FFA600]" : "-rotate-45 text-white/70"
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="pb-4 pl-10 text-white/80 font-generalSans text-sm md:text-base leading-relaxed">
                              {item.content}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
