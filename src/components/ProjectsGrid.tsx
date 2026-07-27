"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface Project {
  id: string;
  title: string;
  year: string;
  tags: string[];
  category: "Design" | "Dev" | "Both";
  description: string;
  image: string;
  altText: string;
  link: string;
  cursorColor: string;
}

const projectsData: Project[] = [
  {
    id: "pclub",
    title: "Pclub.io",
    year: "2022",
    tags: ["Design", "Dev"],
    category: "Both",
    description: "An exclusive community platform designed for high-performance sales leaders and tech executives.",
    image: "/images/12.png",
    altText: "Pclub.io web community platform interface design by Arete",
    link: "https://pclub.io",
    cursorColor: "#FF3530",
  },
  {
    id: "liftinfluence",
    title: "Liftinfluence",
    year: "2022",
    tags: ["Design", "Dev"],
    category: "Both",
    description: "Data-driven influencer marketing web suite empowering global fashion and lifestyle brands.",
    image: "/images/11.png",
    altText: "Liftinfluence marketing analytics application interface by Arete",
    link: "https://liftinfluence.com",
    cursorColor: "#FF5966",
  },
  {
    id: "midas",
    title: "Midas Landing Page",
    year: "2023",
    tags: ["Design"],
    category: "Design",
    description: "High-conversion web3 financial platform landing page built with story-driven scroll animations.",
    image: "/images/9.png",
    altText: "Midas Web3 financial landing page visual design by Arete",
    link: "#",
    cursorColor: "#FFC815",
  },
  {
    id: "carl-sagun",
    title: "Carl Sagun",
    year: "2023",
    tags: ["Dev"],
    category: "Dev",
    description: "Interactive portfolio and design system showcase featuring WebGL background graphics.",
    image: "/images/1.png",
    altText: "Carl Sagun interactive developer portfolio website by Arete",
    link: "#",
    cursorColor: "#CEC5FF",
  },
  {
    id: "3d-palette",
    title: "3D Palette",
    year: "2024",
    tags: ["Design", "Dev"],
    category: "Both",
    description: "Experimental 3D color extraction tool for digital artists and creative developers.",
    image: "/images/3.png",
    altText: "3D Palette color tool web application interface by Arete",
    link: "#",
    cursorColor: "#6DA8FF",
  },
];

export default function ProjectsGrid() {
  const [filter, setFilter] = useState<"All" | "Design" | "Dev">("All");

  const filteredProjects = projectsData.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Design") return p.tags.includes("Design");
    if (filter === "Dev") return p.tags.includes("Dev");
    return true;
  });

  return (
    <section
      id="portfolio"
      aria-label="Featured Projects Portfolio"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-24 bg-black text-white"
    >
      {/* Header & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
        <div>
          <span className="font-generalSans text-xs uppercase tracking-widest text-white/50 block mb-2">
            Selected Works
          </span>
          <h2 className="font-cabinetGrotesk font-medium uppercase tracking-tighter text-white text-5xl md:text-8xl">
            Featured Projects
          </h2>
        </div>

        <div className="flex items-center gap-2 mt-6 md:mt-0" role="tablist" aria-label="Project filter options">
          {(["All", "Design", "Dev"] as const).map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-full font-generalSans text-sm font-medium transition-all cursor-pointer ${
                filter === tab
                  ? "bg-white text-black"
                  : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Projects 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            data-project-cursor
            data-cursor-color={project.cursorColor}
            data-cursor-text="Preview"
            className="group flex flex-col justify-between bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-all duration-300 cursor-none"
          >
            {/* Image Container */}
            <div className="relative w-full h-[320px] md:h-[420px] overflow-hidden">
              <Image
                src={project.image}
                alt={project.altText}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute top-4 right-4 flex gap-2 z-10">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-generalSans text-white/90 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Meta Info */}
            <div className="p-6 md:p-8 flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="font-cabinetGrotesk text-3xl md:text-4xl font-medium text-white group-hover:text-[#FFA600] transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-generalSans text-sm text-white/50">{project.year}</span>
                </div>
                <p className="font-generalSans text-white/70 text-sm md:text-base leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Preview project ${project.title}`}
                className="inline-flex items-center gap-2 font-generalSans text-sm font-medium text-white hover:text-[#FFA600] transition-colors"
              >
                <span>Preview Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
