"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import NavOverlay from "./NavOverlay";

const navLinks = [
  { name: "Clients", href: "#clients" },
  { name: "Services", href: "#services" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#get-started" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Floating Dock Navbar Container */}
      <header className="fixed top-6 left-0 right-0 z-[100] px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pointer-events-none flex justify-center">
        <div className="pointer-events-auto w-full bg-[#121212]/85 backdrop-blur-xl border border-white/15 rounded-full px-6 py-3 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          {/* Logo */}
          <a
            href="#"
            className="font-cabinetGrotesk text-xl md:text-2xl font-bold uppercase tracking-tighter text-white hover:opacity-80 transition-opacity"
          >
            Jijo<span className="text-[#FFA600]">.</span>
          </a>

          {/* Center Section Links (Desktop View with Clean Color Transition) */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest font-generalSans font-semibold text-white/75 hover:text-[#FFA600] transition-colors duration-200 cursor-pointer"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Download CV Button with Animated Circling Glowing Border */}
            <a
              href="/cv.pdf"
              download
              className="hidden sm:inline-flex group relative items-center justify-center overflow-hidden rounded-full p-[1px] transition-transform duration-300 hover:scale-[1.03] cursor-pointer"
              aria-label="Download CV"
            >
              {/* Circling / Spinning glowing border beam */}
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_65%,#FFA600_85%,#ffffff_98%,transparent_100%)]" />

              {/* Glowing aura effect */}
              <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,transparent_65%,#FFA600_85%,#ffffff_98%,transparent_100%)] blur-[3px] opacity-75" />

              {/* Inner Button Content */}
              <span className="relative z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0a0a0a]/90 backdrop-blur-xl text-white font-generalSans text-xs font-semibold uppercase tracking-widest group-hover:text-[#FFA600] transition-colors duration-300">
                <span>Download CV</span>
                <Download className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </a>

            {/* Menu Trigger Pill */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-white text-black font-generalSans text-xs font-bold uppercase tracking-wider hover:bg-[#FFA600] hover:text-white transition-all duration-300 cursor-pointer shadow-md"
            >
              {isMenuOpen ? (
                <>
                  <span>Close</span>
                  <X className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>Menu</span>
                  <Menu className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Fullscreen Navigation Overlay */}
      <NavOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
