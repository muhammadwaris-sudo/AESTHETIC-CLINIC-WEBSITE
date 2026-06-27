"use client";

import Image from "next/image";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { siteConfig } from "@/lib/site-config";

export default function About() {
  const textRef = useScrollReveal<HTMLDivElement>();
  const imageRef = useScrollReveal<HTMLDivElement>({ y: 0 });

  return (
    <Section id="about" background="secondary">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div ref={imageRef} className="relative aspect-[4/5] overflow-hidden rounded-image shadow-soft lg:order-1">
          <Image
            src="/images/placeholders/about-clinic.svg"
            alt="Interior of the Lumière clinic treatment room, calm and minimal"
            fill
            sizes="(max-width: 1024px) 90vw, 600px"
            className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.04]"
          />
        </div>

        <div ref={textRef} className="lg:order-2">
          <Heading size="section" className="mb-6">
            Beauty, Treated as a Science
          </Heading>
          <p className="text-lg leading-relaxed text-text-secondary">
            For over fifteen years, {siteConfig.shortName} has redefined what a
            clinic visit can feel like — pairing rigorous dermatological
            expertise with the calm, considered atmosphere of a luxury
            retreat. Every treatment begins with listening, not selling.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">
            Our mission is simple: deliver visible, lasting results through
            evidence-based medicine, without ever compromising on comfort or
            discretion.
          </p>

          <dl className="mt-12 grid grid-cols-3 gap-8 border-t border-border pt-8">
            {siteConfig.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-heading text-3xl text-text">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </dd>
                <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
