"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function ContactFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="get-started" aria-label="Contact and Footer" className="bg-black text-white pt-24 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex flex-col items-center justify-center text-center">
        {/* Subtitle */}
        <p className="font-generalSans text-white/70 text-lg md:text-xl font-medium mb-6">
          ( Let's see if we're a good fit with a 30 min call )
        </p>

        {/* Big CTA Header */}
        <h2 className="font-cabinetGrotesk font-medium uppercase tracking-tighter text-white text-6xl sm:text-8xl md:text-[11rem] leading-none mb-12">
          Let's Work Together
        </h2>

        {/* Contact & Availability Badges */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="mailto:hello@arete.dev"
            aria-label="Send email to Arete at hello@arete.dev"
            className="px-8 py-4 rounded-full bg-white text-black font-generalSans font-semibold text-lg md:text-xl hover:bg-[#FFA600] hover:text-white transition-all cursor-pointer shadow-xl flex items-center gap-2"
          >
            <span>hello@arete.dev</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>

          <div className="px-6 py-4 rounded-full border border-white/20 bg-white/5 font-generalSans text-sm text-white/80">
            Working Globally • Available Jan'25
          </div>
        </div>

        {/* Social Links Row */}
        <nav aria-label="Social media channels" className="w-full py-8 border-t border-b border-white/10 flex flex-wrap justify-between items-center gap-6">
          <div className="flex flex-wrap gap-6 text-sm font-generalSans text-white/70">
            {[
              { name: "Twitter / X", href: "https://twitter.com" },
              { name: "GitHub", href: "https://github.com" },
              { name: "LinkedIn", href: "https://linkedin.com" },
              { name: "Dribbble", href: "https://dribbble.com" },
              { name: "Instagram", href: "https://instagram.com" },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Arete on ${social.name}`}
                className="hover:text-[#FFA600] transition-colors flex items-center gap-1"
              >
                {social.name}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="flex items-center gap-2 text-xs font-generalSans uppercase tracking-widest text-white/70 hover:text-white transition-colors cursor-pointer group"
          >
            <span>Back to top</span>
            <div className="p-2 rounded-full border border-white/20 group-hover:border-white transition-colors">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </nav>

        {/* Bottom Copyright */}
        <div className="w-full pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-generalSans text-white/40 gap-4">
          <p>© {new Date().getFullYear()} Arete Portfolio. Replicated with precision.</p>
          <p>Designed & Developed with Next.js, GSAP & Tailwind</p>
        </div>
      </div>
    </footer>
  );
}
