"use client";

import { PropsWithChildren } from "react";

import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  useSmoothScroll();

  return <>{children}</>;
}
