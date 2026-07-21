"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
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
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Check if mouse is hovering over a project card
      const target = e.target as HTMLElement | null;
      const projectCard = target?.closest("[data-project-cursor]");

      if (projectCard) {
        const color = projectCard.getAttribute("data-cursor-color") || "#FFA600";
        const text = projectCard.getAttribute("data-cursor-text") || "Preview";
        setProjectCursor({ visible: true, text, bgColor: color });
      } else {
        setProjectCursor((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Small Glowing Pointer Dot */}
      <motion.div
        className="fixed top-0 left-0 w-3.5 h-3.5 rounded-full bg-[#FFA600] pointer-events-none z-[999999] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: projectCursor.visible ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 800, damping: 40 }}
      />

      {/* Larger Ambient Blur Aura */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-[#FFA600]/40 blur-md pointer-events-none z-[999998] -translate-x-1/2 -translate-y-1/2"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: projectCursor.visible ? 0 : 1.5,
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
          scale: projectCursor.visible ? 1 : 0,
          opacity: projectCursor.visible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        {projectCursor.text}
      </motion.div>
    </>
  );
}
