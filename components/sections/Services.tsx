"use client";

import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Button from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { services } from "@/lib/content";

export default function Services() {
  const gridRef = useScrollReveal<HTMLDivElement>(
    { stagger: 0.12, y: 60 },
    "article"
  );

  return (
    <Section id="services">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Heading size="section">Signature Treatments</Heading>
          <p className="mt-4 text-lg text-text-secondary">
            Each treatment is delivered by board-certified specialists using
            the most advanced technology available today.
          </p>
        </div>

        <div ref={gridRef} className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-card bg-card p-0 shadow-soft transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-hover"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-card">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-2xl text-text">{service.title}</h3>
                <p className="mt-3 text-text-secondary">{service.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-text-muted">
                  <span>{service.duration}</span>
                  <span>{service.price}</span>
                </div>
                <Button href="#contact" variant="secondary" size="md" className="mt-6 w-full">
                  Book This Treatment
                </Button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
