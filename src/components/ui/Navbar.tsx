"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.35em] text-white/78 backdrop-blur-xl">
          Terminal Freight AI
        </div>
        <nav className="hidden items-center gap-6 rounded-full border border-white/10 bg-black/20 px-5 py-2 text-xs uppercase tracking-[0.28em] text-white/55 backdrop-blur-xl md:flex">
          <a href="#sequence-1" className="transition hover:text-white">
            Yard
          </a>
          <a href="#sequence-2" className="transition hover:text-white">
            Blueprint
          </a>
          <a href="#network" className="transition hover:text-white">
            Network
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
