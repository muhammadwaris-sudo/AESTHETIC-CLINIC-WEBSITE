"use client";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { beforeAfter } from "@/lib/content";

export default function BeforeAfter() {
  const ref = useScrollReveal<HTMLDivElement>({ y: 60 });

  return (
    <Section id="results" background="beige">
      <Container className="mx-auto max-w-3xl text-center">
        <Heading size="section">Real Results, Real Confidence</Heading>
        <p className="mt-4 text-lg text-text-secondary">
          Drag the slider to see the transformation our patients experience.
        </p>

        <div ref={ref} className="mt-12">
          <BeforeAfterSlider before={beforeAfter.before} after={beforeAfter.after} />
        </div>
      </Container>
    </Section>
  );
}
