"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { num: "01", label: "Home", href: "#" },
  { num: "02", label: "Clients", href: "#clients" },
  { num: "03", label: "Services", href: "#services" },
  { num: "04", label: "Portfolio", href: "#portfolio" },
  { num: "05", label: "About", href: "#about" },
  { num: "06", label: "Contact", href: "#get-started" },
];

const socialLinks = [
  { name: "Twitter / X", href: "https://twitter.com" },
  { name: "GitHub", href: "https://github.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "Dribbble", href: "https://dribbble.com" },
  { name: "Instagram", href: "https://instagram.com" },
];

export default function NavOverlay({ isOpen, onClose }: NavOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[90] bg-[#0c0c0c] text-white flex flex-col justify-between p-6 sm:p-12 lg:p-16 pt-28 sm:pt-32 overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start my-auto">
            {/* Navigation Links */}
            <div className="lg:col-span-7 flex flex-col space-y-6 sm:space-y-8">
              <span className="font-generalSans uppercase text-xs tracking-widest text-[#FFA600] font-semibold mb-2 block">
                Navigation
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + idx * 0.07, duration: 0.4 }}
                  className="group flex items-center gap-4 sm:gap-6 font-cabinetGrotesk text-3xl sm:text-5xl lg:text-6xl font-medium uppercase tracking-normal hover:text-[#FFA600] transition-colors"
                >
                  <span className="text-sm sm:text-lg font-generalSans font-medium text-white/40 group-hover:text-[#FFA600] transition-colors">
                    ({link.num})
                  </span>
                  <span className="tracking-wide">{link.label}</span>
                </motion.a>
              ))}
            </div>

            {/* Additional Info & Socials */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-10 lg:space-y-16 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
              <div>
                <span className="font-generalSans uppercase text-xs tracking-widest text-[#FFA600] font-semibold block mb-3">
                  Get In Touch
                </span>
                <a
                  href="mailto:hello@arete.dev"
                  className="font-cabinetGrotesk text-xl sm:text-3xl font-medium hover:text-[#FFA600] transition-colors block tracking-wide"
                >
                  hello@arete.dev
                </a>
                <p className="mt-3 font-generalSans text-white/60 text-sm sm:text-base leading-relaxed">
                  Based in Accra, Ghana — Working Globally with clients worldwide.
                </p>
              </div>

              <div>
                <span className="font-generalSans uppercase text-xs tracking-widest text-white/50 block mb-4">
                  Social Channels
                </span>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs sm:text-sm font-generalSans text-white/70 hover:text-white transition-colors border border-white/15 px-4 py-2 rounded-full hover:border-[#FFA600]"
                    >
                      {social.name}
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FFA600]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-white/40 font-generalSans uppercase tracking-wider gap-4">
            <span>© {new Date().getFullYear()} Arete Portfolio</span>
            <span>Freelance Creative Developer</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
