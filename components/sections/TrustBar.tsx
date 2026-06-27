"use client";

import Container from "@/components/ui/Container";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { trustBadges } from "@/lib/content";

export default function TrustBar() {
  const ref = useScrollReveal<HTMLDivElement>({ stagger: 0.08, y: 20 }, "span");

  return (
    <section className="border-y border-border bg-bg-secondary py-10" aria-label="Accreditations">
      <Container>
        <div
          ref={ref}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-center"
        >
          {trustBadges.map((badge) => (
            <span
              key={badge}
              className="text-xs font-medium uppercase tracking-[0.15em] text-text-muted"
            >
              {badge}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
