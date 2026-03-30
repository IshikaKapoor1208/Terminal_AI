"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { useImagePreloader } from "@/hooks/useImagePreloader";
import { framePath } from "@/lib/utils";

export function GlobeNetwork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const [useFallback, setUseFallback] = useState(false);
  const globeFrames = useMemo(
    () => Array.from({ length: 120 }, (_, index) => framePath("/globe-loop-frames", index + 1)),
    [],
  );
  const { images, isLoaded } = useImagePreloader(globeFrames);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (!useFallback || !isLoaded || !images.length) {
      return;
    }

    const interval = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % images.length);
    }, 1000 / 24);

    return () => window.clearInterval(interval);
  }, [images.length, isLoaded, useFallback]);

  const videoScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.05, 1]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], [36, -26]);
  const contentOpacity = useTransform(scrollYProgress, [0.12, 0.34, 0.9], [0, 1, 1]);
  const fallbackSrc = images[frameIndex]?.src;

  return (
    <section
      id="network"
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center overflow-hidden bg-[#050505]"
    >
      <motion.div
        style={{ scale: videoScale, y: videoY, willChange: "transform" }}
        className="absolute inset-0 [transform:translateZ(0)]"
      >
        {!useFallback ? (
          <video
            className="h-full w-full object-cover [transform:translateZ(0)]"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onError={() => setUseFallback(true)}
          >
            <source src="/globe-loop.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: fallbackSrc ? `url(${fallbackSrc})` : undefined }}
          />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(102,255,163,0.18),transparent_28%),radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.1),transparent_18%),linear-gradient(180deg,rgba(5,5,5,0.18)_0%,rgba(5,5,5,0.64)_58%,rgba(5,5,5,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(102,255,163,0.08)_0%,transparent_26%,transparent_74%,rgba(102,255,163,0.05)_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl justify-center px-6 md:px-10"
      >
        <div className="rounded-[2rem] border border-[#66ffa3]/18 bg-black/18 px-8 py-10 text-center shadow-[0_0_80px_rgba(102,255,163,0.09)] backdrop-blur-md md:px-14 md:py-14">
          <p className="text-[11px] uppercase tracking-[0.42em] text-[#7dffb0]">
            Global Network
          </p>
          <h2 className="mt-5 text-balance text-4xl font-semibold leading-[0.94] text-white md:text-6xl">
            Connected Across the Globe
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/68 md:text-lg">
            A live logistics network where routes, risks, and freight movement converge into one
            intelligent layer.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
