"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

import { SequenceCanvas } from "@/components/SequenceCanvas";

function HeroParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${6 + ((index * 11) % 88)}%`,
        top: `${10 + ((index * 7) % 72)}%`,
        delay: `${(index % 6) * 0.65}s`,
        duration: `${8 + (index % 5) * 1.2}s`,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="absolute h-1.5 w-1.5 rounded-full bg-white/55 shadow-[0_0_18px_rgba(255,255,255,0.35)]"
          style={{
            left: particle.left,
            top: particle.top,
            animation: `float ${particle.duration} ease-in-out ${particle.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function TruckHeroScroll() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.18, 0.75, 1], [1, 1, 0.3, 0]);

  return (
    <section id="sequence-1" ref={sectionRef} className="relative h-[400vh] bg-surface">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ scale: mediaScale, y: mediaY, willChange: "transform" }}
          className="absolute inset-0 [transform:translateZ(0)]"
        >
          <SequenceCanvas
            basePath="/sequence-1"
            frameCount={120}
            sectionRef={sectionRef}
            className="absolute inset-0"
            particles={<HeroParticles />}
            overlay={
              <>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.16),transparent_25%),radial-gradient(circle_at_78%_20%,rgba(140,255,183,0.12),transparent_28%)]" />
                <motion.div
                  style={{ y: textY, opacity: textOpacity }}
                  className="absolute inset-x-0 top-0 z-10 flex h-full items-center"
                >
                  <div className="mx-auto flex w-full max-w-7xl flex-col px-5 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                      className="max-w-3xl rounded-[2rem] border border-white/10 bg-black/18 p-6 backdrop-blur-md md:p-10"
                    >
                      <p className="mb-5 text-[11px] uppercase tracking-[0.4em] text-white/52">
                        Sequence 01 / Warehouse Intelligence
                      </p>
                      <h1 className="max-w-2xl text-balance text-5xl font-semibold leading-[0.92] text-white md:text-7xl">
                        The Future of Logistics, Rebuilt.
                      </h1>
                      <p className="mt-6 max-w-xl text-sm leading-6 text-white/62 md:text-base">
                        A cinematic freight control surface where every scroll mile reveals how
                        AI sees the yard, the trailer, and the movement between them.
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </>
            }
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-10 z-20 mx-auto flex w-full max-w-7xl justify-between px-5 text-[10px] uppercase tracking-[0.34em] text-white/45 md:px-8">
          <span>Scroll to inspect the truck in full frame</span>
          <span>400vh precision sequence</span>
        </div>
      </div>
    </section>
  );
}
