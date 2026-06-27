"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, X } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import { galleryImages } from "@/lib/content";

export default function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <Section id="gallery">
      <Container>
        <Heading size="section" className="mx-auto max-w-2xl text-center">
          Follow the Glow
        </Heading>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 [&>*:nth-child(odd)]:row-span-1">
          {galleryImages.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(src)}
              className="group relative aspect-square overflow-hidden rounded-card"
              aria-label="Open gallery image"
              style={{ aspectRatio: i % 3 === 0 ? "1/1.2" : "1/1" }}
            >
              <Image
                src={src}
                alt="Clinic patient result"
                fill
                sizes="(max-width: 768px) 45vw, 30vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/40">
                <Camera
                  className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  size={28}
                />
              </div>
            </button>
          ))}
        </div>
      </Container>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[250] flex items-center justify-center bg-charcoal/90 p-6"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Close image"
            className="absolute right-6 top-6 text-white"
            onClick={() => setActive(null)}
          >
            <X size={28} />
          </button>
          <div className="relative h-[80vh] w-full max-w-2xl">
            <Image
              src={active}
              alt="Clinic patient result enlarged"
              fill
              sizes="80vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
