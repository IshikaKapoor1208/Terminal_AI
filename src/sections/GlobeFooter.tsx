"use client";

import { useEffect, useMemo, useState } from "react";

import { useImagePreloader } from "@/hooks/useImagePreloader";
import { framePath } from "@/lib/utils";

export function GlobeFooter() {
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

  const fallbackSrc = images[frameIndex]?.src;

  return (
    <footer id="network" className="relative min-h-[100svh] overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(140,255,183,0.08),transparent_35%),linear-gradient(180deg,rgba(5,5,5,0.2),rgba(5,5,5,0.78))]" />

      {!useFallback ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          onError={() => setUseFallback(true)}
        >
          <source src="/globe-loop.mp4" type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-90 transition-opacity duration-500"
          style={{
            backgroundImage: fallbackSrc ? `url(${fallbackSrc})` : undefined,
          }}
        />
      )}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.12),rgba(5,5,5,0.64)_55%,rgba(5,5,5,0.94))]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-between px-5 py-10 md:px-8 md:py-14">
        <div className="max-w-3xl pt-12 md:pt-20">
          <p className="text-[11px] uppercase tracking-[0.4em] text-white/48">
            Global network footer
          </p>
          <h2 className="mt-5 text-balance text-4xl font-semibold leading-[0.95] text-white md:text-6xl">
            AI-driven logistics intelligence
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-6 text-white/60 md:text-base">
            Routing, inspections, yard coordination, and global freight visibility converge into
            one cinematic systems layer.
          </p>
        </div>

        <div className="grid gap-6 rounded-[2rem] border border-white/10 bg-black/28 p-6 backdrop-blur-md md:grid-cols-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-white/42">Coverage</p>
            <p className="mt-3 text-2xl font-medium text-white">146 live corridors</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-white/42">Prediction</p>
            <p className="mt-3 text-2xl font-medium text-white">12h route anomaly horizon</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-white/42">Decisioning</p>
            <p className="mt-3 text-2xl font-medium text-white">Autonomous dispatch insights</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
