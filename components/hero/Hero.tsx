"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import HeroParticlesClient from "./HeroParticlesClient";
import { splitChars } from "@/animations/split-text";
import { DURATION, EASE, STAGGER, prefersReducedMotion } from "@/animations/constants";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const paraRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const tl = gsap.timeline({ delay: 0.2 });

    if (headlineRef.current) {
      const chars = splitChars(headlineRef.current);
      tl.fromTo(
        chars,
        { opacity: 0, y: 80, rotate: 3 },
        {
          opacity: 1,
          y: 0,
          rotate: 0,
          duration: DURATION.hero,
          stagger: STAGGER.tight,
          ease: EASE.out,
        }
      );
    }

    if (paraRef.current) {
      tl.fromTo(
        paraRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: DURATION.normal, ease: EASE.out },
        "-=0.8"
      );
    }

    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: DURATION.normal, ease: EASE.out },
        "-=0.6"
      );
    }

    if (imageRef.current) {
      tl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.15, rotate: -2 },
        { opacity: 1, scale: 1, rotate: 0, duration: DURATION.hero, ease: EASE.out },
        0.1
      );

      gsap.to(imageRef.current, {
        y: 10,
        duration: 6,
        ease: EASE.float,
        yoyo: true,
        repeat: -1,
        delay: DURATION.hero,
      });
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <HeroParticlesClient />

      <Container className="relative z-10 grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Badge className="mb-8">Boutique Aesthetic &amp; Dermatology</Badge>

          <h1
            ref={headlineRef}
            className="font-heading text-[clamp(2.75rem,6vw,6rem)] leading-[0.95] tracking-[-0.05em] text-text"
          >
            Where Science Meets Quiet Luxury
          </h1>

          <p
            ref={paraRef}
            className="mt-8 max-w-md text-lg leading-relaxed text-text-secondary"
          >
            {siteConfig.description}
          </p>

          <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#contact" withArrow>
              Book a Consultation
            </Button>
            <Button href="#services" variant="secondary">
              Explore Treatments
            </Button>
          </div>

          <dl className="mt-16 flex flex-wrap gap-10">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-4xl text-text">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>

        <div ref={imageRef} className="relative mx-auto aspect-[4/5] w-full max-w-md">
          <Image
            src="/images/placeholders/hero-portrait.svg"
            alt="Portrait of a calm patient with radiant, healthy skin at Lumière clinic"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 480px"
            className="rounded-image object-cover shadow-hover"
          />
        </div>
      </Container>
    </section>
  );
}
