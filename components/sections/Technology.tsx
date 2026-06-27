"use client";

import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { technologies } from "@/lib/content";

export default function Technology() {
  const gridRef = useScrollReveal<HTMLDivElement>({ stagger: 0.1, y: 50 }, "div.tech-card");

  return (
    <Section background="secondary">
      <Container>
        <Heading size="section" className="mx-auto max-w-2xl text-center">
          Advanced Clinical Technology
        </Heading>

        <div ref={gridRef} className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="tech-card group rounded-card bg-card p-8 shadow-soft transition-all duration-500 [perspective:1000px] hover:-translate-y-1 hover:shadow-hover hover:[transform:rotateX(3deg)]"
            >
              <div className="mb-4 h-1 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-16" />
              <h3 className="font-heading text-xl text-text">{tech.name}</h3>
              <p className="mt-2 text-sm text-text-secondary">{tech.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
