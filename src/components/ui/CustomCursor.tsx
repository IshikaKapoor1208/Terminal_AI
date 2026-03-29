"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const cursorX = useSpring(x, { stiffness: 260, damping: 28 });
  const cursorY = useSpring(y, { stiffness: 260, damping: 28 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX - 18);
      y.set(event.clientY - 18);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-9 w-9 rounded-full border border-white/30 bg-white/5 mix-blend-screen backdrop-blur-sm md:block"
      style={{ x: cursorX, y: cursorY }}
    >
      <div className="absolute inset-2 rounded-full border border-[#8cffb7]/55" />
    </motion.div>
  );
}
