"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Divider from "@/components/ui/Divider";
import { faqs } from "@/lib/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section background="secondary">
      <Container className="mx-auto max-w-3xl">
        <Heading size="section" className="text-center">
          Frequently Asked Questions
        </Heading>

        <div className="mt-12 divide-y divide-border">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question}>
                <button
                  className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span className="font-heading text-lg text-text">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-gold transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  className="overflow-hidden transition-[max-height] duration-300 ease-out"
                  style={{ maxHeight: open ? "200px" : "0px" }}
                >
                  <p className="pb-6 text-text-secondary">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
        <Divider />
      </Container>
    </Section>
  );
}
