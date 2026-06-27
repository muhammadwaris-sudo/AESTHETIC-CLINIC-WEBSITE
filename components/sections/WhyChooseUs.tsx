"use client";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const reasons = [
  { value: 15, suffix: "+", label: "Years of combined expertise" },
  { value: 20, suffix: "+", label: "Industry awards" },
  { value: 5, suffix: "★", label: "Average patient rating" },
  { value: 100, suffix: "%", label: "Board-certified providers" },
];

export default function WhyChooseUs() {
  const ref = useScrollReveal<HTMLDivElement>({ stagger: 0.12, y: 40 }, "div.reason");

  return (
    <Section>
      <Container>
        <Heading size="section" className="mx-auto max-w-2xl text-center">
          Why Patients Choose Lumière
        </Heading>

        <div
          ref={ref}
          className="relative mt-16 grid grid-cols-2 gap-10 md:grid-cols-4"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-8 hidden h-px bg-border md:block"
          />
          {reasons.map((reason) => (
            <div key={reason.label} className="reason relative text-center">
              <div className="mx-auto mb-4 h-3 w-3 rounded-full bg-gold" />
              <p className="font-heading text-4xl text-text">
                <AnimatedNumber value={reason.value} suffix={reason.suffix} />
              </p>
              <p className="mt-2 text-sm text-text-muted">{reason.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
