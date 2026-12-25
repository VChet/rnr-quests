import type { Size, Viewport } from "@/types/map";

export const DIMENSIONS = {
  width: 2000,
  height: 3000
} as const satisfies Size;

export const DEFAULT_VIEWPORT = {
  x: 0,
  y: 0,
  ...DIMENSIONS
} as const satisfies Viewport;
