"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/platform", label: "Platform" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 top-0 z-50 w-full"
    >
      <div
        className={`border-b border-white/10 backdrop-blur-md transition-all duration-300 ${
          isScrolled ? "bg-black/70 shadow-[0_10px_40px_rgba(0,0,0,0.28)]" : "bg-black/40"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-12">
          <Link
            href="/"
            className="text-sm font-medium uppercase tracking-[0.38em] text-white transition-all duration-300 hover:text-green-400"
          >
            Terminal
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative text-sm uppercase tracking-[0.28em] transition-all duration-300 ${
                    isActive ? "text-green-400" : "text-white/72 hover:text-green-400"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-green-400 transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/contact"
              className="rounded-full border border-white/20 px-5 py-2 text-sm uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-white hover:text-black"
            >
              Contact
            </Link>
          </div>

          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white transition-all duration-300 hover:text-green-400 md:hidden"
          >
            <span className="sr-only">Toggle navigation menu</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={`block h-px w-5 bg-current transition-all duration-300 ${
                  isOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-current transition-all duration-300 ${
                  isOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 md:hidden"
            >
              <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-4 md:px-12">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-sm uppercase tracking-[0.28em] transition-all duration-300 ${
                        isActive ? "text-green-400" : "text-white/72 hover:text-green-400"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  className="mt-2 rounded-full border border-white/20 px-5 py-3 text-center text-sm uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-white hover:text-black"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
