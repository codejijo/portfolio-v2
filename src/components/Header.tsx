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
            Arete<span className="text-[#FFA600]">.</span>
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
            {/* Download CV Button (Hidden on Mobile, Visible on Tablet/Desktop) */}
            <a
              href="/cv.pdf"
              download
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white font-generalSans text-xs font-semibold uppercase tracking-widest hover:border-[#FFA600] hover:text-[#FFA600] transition-all cursor-pointer"
              aria-label="Download CV"
            >
              <span>Download CV</span>
              <Download className="w-3.5 h-3.5" />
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
