"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMemo, useRef } from "react";

import { SequenceCanvas } from "@/components/SequenceCanvas";

function WireframeParticles() {
  const streams = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        id: index,
        left: `${8 + ((index * 5.7) % 80)}%`,
        top: `${28 + ((index * 3.1) % 36)}%`,
        delay: `${(index % 6) * 0.35}s`,
        duration: `${3.6 + (index % 4) * 0.5}s`,
        color: index % 3 === 0 ? "rgba(140,255,183,0.95)" : "rgba(255,255,255,0.82)",
      })),
    [],
  );

  return (
    <div className="absolute inset-0 overflow-hidden">
      {streams.map((stream) => (
        <span
          key={stream.id}
          className="absolute h-px w-20 rounded-full blur-[0.5px]"
          style={{
            left: stream.left,
            top: stream.top,
            background: `linear-gradient(90deg, transparent 0%, ${stream.color} 45%, transparent 100%)`,
            boxShadow: `0 0 22px ${stream.color}`,
            animation: `float ${stream.duration} ease-in-out ${stream.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function TruckWireframe() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const panelOpacity = useTransform(scrollYProgress, [0.04, 0.2, 0.88], [0, 1, 0.78]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const panelScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.95, 1, 1.03]);

  return (
    <section
      id="sequence-2"
      ref={sectionRef}
      className="mask-noise relative h-[320vh] bg-[#050505]"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <SequenceCanvas
          basePath="/sequence-2"
          frameCount={120}
          sectionRef={sectionRef}
          className="absolute inset-0"
          darken
          particles={<WireframeParticles />}
          overlay={
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,241,255,0.06),transparent_45%),radial-gradient(circle_at_74%_26%,rgba(102,255,163,0.08),transparent_24%),linear-gradient(180deg,rgba(2,9,14,0.3),rgba(5,5,5,0.82))]" />
              <motion.div
                style={{ opacity: panelOpacity, y: panelY, scale: panelScale }}
                className="absolute inset-x-0 top-0 z-10 flex h-full items-center"
              >
                <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 md:grid-cols-[1.15fr_0.85fr] md:px-8">
                  <div className="max-w-2xl">
                    <p className="mb-5 text-[11px] uppercase tracking-[0.4em] text-white/45">
                      Sequence 03 / Blueprint Intelligence
                    </p>
                    <h2 className="text-balance text-4xl font-semibold leading-[0.95] text-white md:text-6xl">
                      Freight turned into a live neural blueprint.
                    </h2>
                    <p className="mt-6 max-w-xl text-sm leading-6 text-white/58 md:text-base">
                      Internal trailer geometry, cabin structure, and motion telemetry are
                      reframed into a transparent AI model built for orchestration.
                    </p>
                  </div>

                  <div className="self-end rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-glow backdrop-blur-md">
                    <div className="mb-7 flex items-center justify-between text-[10px] uppercase tracking-[0.34em] text-white/42">
                      <span>UI overlay</span>
                      <span>Glowing mesh</span>
                    </div>
                    <div className="mb-6 flex flex-wrap gap-2">
                      <span className="rounded-full border border-[#66ffa3]/20 bg-[#66ffa3]/10 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-[#96ffc0]">
                        Structural map
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/52">
                        Live telemetry
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-white/52">
                        Route anomaly
                      </span>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/38">
                          Trailer scan
                        </p>
                        <p className="mt-2 text-2xl font-medium text-white">
                          98.4% structural fidelity
                        </p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-white/38">
                          Cabin intelligence
                        </p>
                        <p className="mt-2 text-2xl font-medium text-white">
                          Driver context layered with route risk
                        </p>
                      </div>
                      <div className="h-px bg-white/10" />
                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="rounded-[1.2rem] border border-white/10 bg-black/20 px-4 py-3">
                          <p className="text-[10px] uppercase tracking-[0.28em] text-white/36">
                            Overlay label
                          </p>
                          <p className="mt-2 text-sm text-white/70">Cab integrity map</p>
                        </div>
                        <div className="rounded-[1.2rem] border border-[#66ffa3]/15 bg-[#66ffa3]/[0.04] px-4 py-3">
                          <p className="text-[10px] uppercase tracking-[0.28em] text-[#96ffc0]">
                            Overlay label
                          </p>
                          <p className="mt-2 text-sm text-white/74">Sensor fusion path</p>
                        </div>
                      </div>
                      <p className="text-sm leading-6 text-white/52">
                        Minimal white and green data trails animate through the truck frame to
                        suggest route decisions, inspection events, and warehouse handoffs.
                      </p>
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
