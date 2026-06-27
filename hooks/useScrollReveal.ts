"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DURATION, EASE, prefersReducedMotion } from "@/animations/constants";

gsap.registerPlugin(ScrollTrigger);

type RevealOptions = {
  y?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
};

/** Fades + slides up an element (or its direct children) as it enters the viewport. */
export function useScrollReveal<T extends HTMLElement>(
  options: RevealOptions = {},
  childSelector?: string
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const targets = childSelector
      ? el.querySelectorAll(childSelector)
      : el;

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y: options.y ?? 80 },
      {
        opacity: 1,
        y: 0,
        duration: options.duration ?? DURATION.large,
        delay: options.delay ?? 0,
        stagger: options.stagger ?? 0,
        ease: EASE.out,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [options.y, options.duration, options.delay, options.stagger, childSelector]);

  return ref;
}
