"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

import { SequenceCanvas } from "@/components/SequenceCanvas";

function SignalTrails() {
  const trails = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        id: index,
        left: `${10 + ((index * 6.8) % 78)}%`,
        top: `${20 + ((index * 4.3) % 48)}%`,
        delay: `${(index % 5) * 0.3}s`,
        duration: `${4.2 + (index % 4) * 0.5}s`,
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {trails.map((trail) => (
        <span
          key={trail.id}
          className="absolute h-px w-24 rounded-full bg-[linear-gradient(90deg,transparent_0%,rgba(102,255,163,0.95)_50%,transparent_100%)] shadow-[0_0_22px_rgba(102,255,163,0.35)]"
          style={{
            left: trail.left,
            top: trail.top,
            animation: `float ${trail.duration} ease-in-out ${trail.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function TruckIntelligence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const panelOpacity = useTransform(scrollYProgress, [0.08, 0.2, 0.88], [0, 1, 0.82]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["10%", "-8%"]);
  const panelScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.96, 1, 1.02]);
  const statY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section
      id="intelligence"
      ref={sectionRef}
      className="relative h-[220vh] bg-[#050505]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <SequenceCanvas
          basePath="/sequence-1"
          frameCount={120}
          sectionRef={sectionRef}
          className="absolute inset-0"
          frameWindow={[0.12, 0.92]}
          particles={<SignalTrails />}
          overlay={
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(102,255,163,0.1),transparent_26%),linear-gradient(180deg,rgba(5,5,5,0.32)_0%,rgba(5,5,5,0.16)_28%,rgba(5,5,5,0.78)_100%)]" />
              <motion.div
                style={{ opacity: panelOpacity, y: panelY, scale: panelScale }}
                className="absolute inset-x-0 top-0 z-10 flex h-full items-center"
              >
                <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
                  <div className="max-w-2xl">
                    <p className="mb-5 text-[11px] uppercase tracking-[0.4em] text-[#7dffb0]">
                      Sequence 02 / Freight Signal Layer
                    </p>
                    <h2 className="text-balance text-4xl font-semibold leading-[0.95] text-white md:text-6xl">
                      AI-Powered Freight Intelligence
                    </h2>
                    <p className="mt-6 max-w-xl text-sm leading-6 text-white/62 md:text-base">
                      Every lane, trailer, and dock event is translated into a living operational
                      model built for faster dispatch decisions and fewer blind spots.
                    </p>
                  </div>

                  <div className="relative grid gap-4 self-end rounded-[2rem] border border-white/10 bg-black/26 p-6 backdrop-blur-md">
                    <motion.div
                      style={{ y: statY }}
                      className="absolute -left-4 top-5 rounded-full border border-[#66ffa3]/20 bg-black/55 px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-[#96ffc0] shadow-[0_0_24px_rgba(102,255,163,0.12)]"
                    >
                      +24% Efficiency
                    </motion.div>
                    <motion.div
                      style={{ y: statY }}
                      className="absolute -right-3 bottom-6 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[10px] uppercase tracking-[0.32em] text-white/58"
                    >
                      3.2s insight latency
                    </motion.div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.34em] text-white/42">
                      <span>Signal stack</span>
                      <span>Realtime</span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-4">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-white/42">
                          ETA confidence
                        </p>
                        <p className="mt-3 text-2xl font-medium text-white">99.1%</p>
                      </div>
                      <div className="rounded-[1.4rem] border border-[#66ffa3]/15 bg-[#66ffa3]/[0.05] p-4">
                        <p className="text-[10px] uppercase tracking-[0.28em] text-[#96ffc0]">
                          Route variance
                        </p>
                        <p className="mt-3 text-2xl font-medium text-white">-18%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          }
        />
      </div>
    </section>
  );
}
