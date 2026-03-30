"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(14);

  useEffect(() => {
    let interval = window.setInterval(() => {
      setProgress((current) => (current >= 88 ? current : current + 6));
    }, 90);

    const complete = () => {
      window.clearInterval(interval);
      setProgress(100);
      window.setTimeout(() => setIsVisible(false), 260);
    };

    if (document.readyState === "complete") {
      complete();
      return;
    }

    window.addEventListener("load", complete);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener("load", complete);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]"
        >
          <div className="flex w-[min(22rem,calc(100%-2.5rem))] flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.34em] text-white/54">
              <span>Terminal</span>
              <span>{progress}%</span>
            </div>
            <div className="h-px overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-white/70 via-[#7dffb0] to-white/70"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
