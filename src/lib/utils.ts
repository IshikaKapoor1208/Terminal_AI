import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function padFrameNumber(frame: number, digits = 3) {
  return String(frame).padStart(digits, "0");
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function framePath(basePath: string, frame: number) {
  return `${basePath}/ezgif-frame-${padFrameNumber(frame)}.jpg`;
}
