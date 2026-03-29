"use client";

import { useEffect, useMemo, useState } from "react";

type PreloadState = {
  images: HTMLImageElement[];
  loadedCount: number;
  isLoaded: boolean;
};

export function useImagePreloader(srcs: string[]): PreloadState {
  const stableSrcs = useMemo(() => srcs, [srcs]);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!stableSrcs.length) {
      setImages([]);
      setLoadedCount(0);
      return;
    }

    let active = true;
    let completed = 0;
    const nextImages = stableSrcs.map((src) => {
      const image = new Image();
      image.decoding = "async";
      image.loading = "eager";

      const markComplete = () => {
        completed += 1;
        if (active) {
          setLoadedCount(completed);
        }
      };

      image.onload = markComplete;
      image.onerror = markComplete;
      image.src = src;
      return image;
    });

    if (active) {
      setImages(nextImages);
      setLoadedCount(0);
    }

    return () => {
      active = false;
    };
  }, [stableSrcs]);

  return {
    images,
    loadedCount,
    isLoaded: stableSrcs.length > 0 && loadedCount >= stableSrcs.length,
  };
}
