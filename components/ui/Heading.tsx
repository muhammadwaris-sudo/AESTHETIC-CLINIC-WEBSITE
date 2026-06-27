"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { splitWords } from "@/animations/split-text";
import { DURATION, EASE, STAGGER, prefersReducedMotion } from "@/animations/constants";

gsap.registerPlugin(ScrollTrigger);

interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "hero" | "section" | "large" | "medium" | "small";
  className?: string;
  animate?: boolean;
  children: string;
}

const sizeStyles: Record<NonNullable<HeadingProps["size"]>, string> = {
  hero: "text-[clamp(2.75rem,6vw,6rem)] leading-[0.95] tracking-[-0.05em]",
  section: "text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] tracking-[-0.03em]",
  large: "text-[clamp(2rem,3.5vw,3rem)] leading-tight tracking-[-0.03em]",
  medium: "text-[clamp(1.5rem,2.5vw,2.25rem)] leading-tight",
  small: "text-[clamp(1.25rem,2vw,1.75rem)] leading-snug",
};

export default function Heading({
  as = "h2",
  size = "section",
  className,
  animate = true,
  children,
}: HeadingProps) {
  const Tag = as;
  const ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !animate || prefersReducedMotion()) return;

    const words = splitWords(el);

    const tween = gsap.fromTo(
      words,
      { opacity: 0, y: 40, rotate: 3 },
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: DURATION.large,
        stagger: STAGGER.normal,
        ease: EASE.out,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [animate, children]);

  return (
    <Tag ref={ref} className={cn("font-heading text-balance", sizeStyles[size], className)}>
      {children}
    </Tag>
  );
}
