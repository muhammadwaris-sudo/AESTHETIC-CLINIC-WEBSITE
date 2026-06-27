import { MapPin, Clock, Phone, Mail } from "lucide-react";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import BookingForm from "./BookingForm";
import { siteConfig } from "@/lib/site-config";

export default function Contact() {
  return (
    <Section id="contact" background="secondary">
      <Container className="grid gap-16 lg:grid-cols-2">
        <div>
          <Heading size="section" className="mb-6">
            Begin Your Journey
          </Heading>
          <p className="max-w-md text-lg text-text-secondary">
            Schedule a private consultation with our team. We&rsquo;ll
            confirm your appointment within one business day.
          </p>

          <dl className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-1 shrink-0 text-gold" size={20} />
              <div>
                <dt className="text-sm font-medium text-text">Address</dt>
                <dd className="text-text-secondary">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 shrink-0 text-gold" size={20} />
              <div>
                <dt className="text-sm font-medium text-text">Hours</dt>
                <dd className="text-text-secondary">
                  {siteConfig.hours.map((h) => (
                    <span key={h.day} className="block">
                      {h.day}: {h.time}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="mt-1 shrink-0 text-gold" size={20} />
              <div>
                <dt className="text-sm font-medium text-text">Phone</dt>
                <dd className="text-text-secondary">{siteConfig.phone}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="mt-1 shrink-0 text-gold" size={20} />
              <div>
                <dt className="text-sm font-medium text-text">Email</dt>
                <dd className="text-text-secondary">{siteConfig.email}</dd>
              </div>
            </div>
          </dl>

          <div
            className="mt-10 aspect-[4/3] w-full rounded-image bg-[linear-gradient(135deg,#efe7de,#e8e5e2)]"
            role="img"
            aria-label="Map showing the clinic location"
          />
        </div>

        <div className="rounded-card bg-card p-8 shadow-soft md:p-10">
          <BookingForm />
        </div>
      </Container>
    </Section>
  );
}
