"use client";

import { useState } from "react";
import { X, Maximize2, Minimize2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function VideoCTAWidget() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[50000] pointer-events-auto">
      <AnimatePresence>
        {!isExpanded ? (
          /* Mini Widget */
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative w-[180px] h-[240px] rounded-xl overflow-visible shadow-2xl border border-white/20 bg-black"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsVisible(false)}
              className="absolute z-50 -right-3 -top-3 h-9 w-9 rounded-full bg-[#121212] hover:bg-[#262626] border border-white/20 flex items-center justify-center text-white transition-transform hover:scale-110 cursor-pointer"
              aria-label="Close CTA Video"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Expand Button */}
            <button
              onClick={() => setIsExpanded(true)}
              className="absolute bottom-3 right-3 text-white/80 hover:text-white hover:scale-110 transition-all z-50 cursor-pointer bg-black/50 p-1.5 rounded-full backdrop-blur-sm"
              aria-label="Expand CTA Video"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Hello Badge */}
            <div className="absolute bg-[#FFA600] animate-bounce z-50 -left-8 top-8 h-8 rounded-full rounded-br-none flex items-center justify-center px-3 shadow-md">
              <p className="font-generalSans text-xs font-semibold text-white">Hello!</p>
            </div>

            {/* Video Element */}
            <video
              className="w-full h-full object-cover rounded-xl"
              muted
              loop
              playsInline
              autoPlay
            >
              <source src="/video/video-cta.mp4" type="video/mp4" />
            </video>
          </motion.div>
        ) : (
          /* Expanded Video Modal */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-[60000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-2xl bg-black rounded-2xl border border-white/20 overflow-hidden shadow-2xl">
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/70 text-white hover:bg-white hover:text-black transition-colors"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
              <video
                className="w-full h-auto object-cover rounded-2xl"
                controls
                autoPlay
                loop
                muted
              >
                <source src="/video/video-cta.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
