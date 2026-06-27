"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import { prefersReducedMotion } from "@/animations/constants";
import { journeySteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function PatientJourney() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const line = lineRef.current;
    if (!wrapper || !line || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapper,
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <Section background="secondary">
      <Container>
        <Heading size="section" className="mx-auto max-w-2xl text-center">
          The Patient Journey
        </Heading>

        <div ref={wrapperRef} className="relative mt-20">
          <div className="absolute left-0 right-0 top-3 hidden h-px bg-border md:block" />
          <div
            ref={lineRef}
            className="absolute left-0 top-3 hidden h-px w-full origin-left bg-gold md:block"
          />

          <ol className="grid gap-10 md:grid-cols-5">
            {journeySteps.map((step, i) => (
              <li key={step.title} className="relative text-center">
                <div className="mx-auto mb-5 flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-semibold text-white">
                  {i + 1}
                </div>
                <h3 className="font-heading text-lg text-text">{step.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
