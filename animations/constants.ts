export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  large: 1.2,
  hero: 1.6,
} as const;

export const EASE = {
  out: "power4.out",
  hover: "power2.out",
  float: "sine.inOut",
} as const;

export const STAGGER = {
  tight: 0.03,
  normal: 0.08,
  cards: 0.12,
  testimonials: 0.15,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
