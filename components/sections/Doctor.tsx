"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { prefersReducedMotion } from "@/animations/constants";
import { siteConfig } from "@/lib/site-config";

gsap.registerPlugin(ScrollTrigger);

export default function Doctor() {
  const textRef = useScrollReveal<HTMLDivElement>();
  const signatureRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const path = signatureRef.current;
    if (!path || prefersReducedMotion()) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tween = gsap.to(path, {
      strokeDashoffset: 0,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: path,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <Section id="doctor">
      <Container className="grid items-center gap-16 lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-image shadow-soft">
          <Image
            src="/images/placeholders/doctor-portrait.svg"
            alt={`${siteConfig.doctor.name}, ${siteConfig.doctor.title}`}
            fill
            sizes="(max-width: 1024px) 90vw, 700px"
            className="object-cover"
          />
        </div>

        <div ref={textRef}>
          <Heading size="section" className="mb-4">
            Meet the Doctor
          </Heading>
          <p className="font-heading text-2xl text-text">{siteConfig.doctor.name}</p>
          <p className="text-sm uppercase tracking-[0.15em] text-gold-dark">
            {siteConfig.doctor.title}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-text-secondary">
            With over fifteen years of clinical practice, Dr. Vance has built
            a reputation for combining meticulous technique with a deeply
            personal approach to patient care. Her philosophy: enhance, never
            alter.
          </p>

          <svg
            viewBox="0 0 220 80"
            className="mt-8 h-16 w-56 text-gold-dark"
            fill="none"
            aria-hidden="true"
          >
            <path
              ref={signatureRef}
              d="M10 60 C 30 10, 50 70, 70 30 S 110 10, 120 50 S 160 70, 180 20 S 200 60, 210 40"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </Container>
    </Section>
  );
}
