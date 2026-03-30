"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = [
  { href: "/platform", label: "Platform" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-[#050505]">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-10 md:px-8 md:py-14"
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.38em] text-[#7dffb0]">Terminal</p>
            <h3 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-4xl">
              AI Logistics Infrastructure
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/54 md:text-base">
              Built for premium freight operations, cinematic control surfaces, and faster
              decisions across the supply chain.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-[11px] uppercase tracking-[0.28em] text-white/48">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-all duration-300 hover:text-[#7dffb0]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/8" />

        <div className="flex flex-col gap-3 text-xs text-white/36 md:flex-row md:items-center md:justify-between">
          <p>AI Logistics Infrastructure</p>
          <p>{new Date().getFullYear()} Terminal. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
}
