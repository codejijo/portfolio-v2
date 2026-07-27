"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);
  const [projectCursor, setProjectCursor] = useState<{
    visible: boolean;
    text: string;
    bgColor: string;
  }>({
    visible: false,
    text: "Preview",
    bgColor: "#FFA600",
  });

  useEffect(() => {
    // Only enable custom cursor on devices with a fine pointer (mouse / desktop) and screen width >= 768px
    const mediaQuery = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    setIsDesktopPointer(mediaQuery.matches);

    const handleMediaChange = (e: MediaQueryListEvent) => {
      setIsDesktopPointer(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!mediaQuery.matches) return;
      if (!isVisible) setIsVisible(true);
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;

      // Check if mouse is hovering over a project card
      const projectCard = target?.closest("[data-project-cursor]");
      if (projectCard) {
        const color = projectCard.getAttribute("data-cursor-color") || "#FFA600";
        const text = projectCard.getAttribute("data-cursor-text") || "Preview";
        setProjectCursor({ visible: true, text, bgColor: color });
      } else {
        setProjectCursor((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }

      // Check if mouse is hovering over an interactive element
      const isInteractive = !!target?.closest(
        "a, button, input, textarea, select, [role='button'], .cursor-pointer, [data-cursor-interactive]"
      );
      setIsHovered(isInteractive && !projectCard);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  if (!isDesktopPointer) return null;

  return (
    <div className="hidden md:block">
      {/* Small Glowing Pointer Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3.5 h-3.5 rounded-full bg-[#FFA600] pointer-events-none z-[999999] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: projectCursor.visible ? 0 : isHovered ? 1.8 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 800, damping: 40 }}
      />

      {/* Larger Ambient Blur Aura */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-[#FFA600]/40 blur-md pointer-events-none z-[999998] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: projectCursor.visible ? 0 : isHovered ? 2.5 : 1.5,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />

      {/* Project Hover Cursor Label Badge */}
      <motion.div
        className="fixed top-0 left-0 z-[999999] pointer-events-none -translate-x-1/2 -translate-y-1/2 px-6 py-2 rounded-full font-cabinetGrotesk text-sm font-bold uppercase text-black shadow-2xl tracking-wider"
        style={{ backgroundColor: projectCursor.bgColor }}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: projectCursor.visible && isVisible ? 1 : 0,
          opacity: projectCursor.visible && isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        {projectCursor.text}
      </motion.div>
    </div>
  );
}
