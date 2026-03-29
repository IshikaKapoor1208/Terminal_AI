"use client";

import {
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";
import { CSSProperties, RefObject, useEffect, useMemo, useRef, useState } from "react";

import { useImagePreloader } from "@/hooks/useImagePreloader";
import { clamp, framePath } from "@/lib/utils";

type SequenceCanvasProps = {
  basePath: string;
  frameCount: number;
  sectionRef: RefObject<HTMLElement | null>;
  className?: string;
  overlay?: ReactNode;
  particles?: ReactNode;
  darken?: boolean;
  frameWindow?: [number, number];
};

function drawContainImage(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
) {
  const ratio = Math.min(canvasWidth / image.width, canvasHeight / image.height);
  const drawWidth = image.width * ratio;
  const drawHeight = image.height * ratio;
  const offsetX = (canvasWidth - drawWidth) / 2;
  const offsetY = (canvasHeight - drawHeight) / 2;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

function progressToIndex(progress: number, frameCount: number, frameWindow?: [number, number]) {
  const [startWindow, endWindow] = frameWindow ?? [0, 1];
  const normalized = clamp((progress - startWindow) / (endWindow - startWindow || 1), 0, 1);
  return Math.round(normalized * (frameCount - 1));
}

export function SequenceCanvas({
  basePath,
  frameCount,
  sectionRef,
  className,
  overlay,
  particles,
  darken = false,
  frameWindow,
}: SequenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hasMounted, setHasMounted] = useState(false);
  const frameSources = useMemo(
    () => Array.from({ length: frameCount }, (_, index) => framePath(basePath, index + 1)),
    [basePath, frameCount],
  );
  const { images, loadedCount, isLoaded } = useImagePreloader(frameSources);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const frameValue = useTransform(scrollYProgress, (value) =>
    progressToIndex(value, frameCount, frameWindow),
  );

  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const image = images[frameIndex];
    if (!canvas || !image || !image.complete) {
      return;
    }

    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? window.innerWidth;
    const height = parent?.clientHeight ?? window.innerHeight;
    const ratio = window.devicePixelRatio || 1;
    const targetWidth = Math.floor(width * ratio);
    const targetHeight = Math.floor(height * ratio);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(ratio, ratio);
    drawContainImage(ctx, image, width, height);

    if (darken) {
      ctx.fillStyle = "rgba(3, 7, 14, 0.2)";
      ctx.fillRect(0, 0, width, height);
    }
  };

  useMotionValueEvent(frameValue as MotionValue<number>, "change", (latest) => {
    renderFrame(latest);
  });

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    renderFrame(0);

    const handleResize = () => {
      renderFrame(frameValue.get());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameValue, isLoaded]);

  return (
    <div className={className}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_48%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.25)_0%,rgba(5,5,5,0.08)_20%,rgba(5,5,5,0.5)_100%)]" />
      {particles}
      {overlay}

      {!isLoaded && (
        <div className="absolute inset-x-0 bottom-8 mx-auto flex w-[min(24rem,calc(100%-2rem))] flex-col gap-3 rounded-full border border-white/10 bg-black/40 px-5 py-3 backdrop-blur-md">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.32em] text-white/65">
            <span>Preloading sequence</span>
            <span>{Math.round((loadedCount / frameCount) * 100)}%</span>
          </div>
          <div className="h-px overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-white/70 via-[#8cffb7] to-white/70 transition-all duration-300"
              style={
                {
                  width: `${(loadedCount / frameCount) * 100}%`,
                } as CSSProperties
              }
            />
          </div>
        </div>
      )}

      {!hasMounted && <div className="absolute inset-0 bg-[#050505]" />}
    </div>
  );
}
