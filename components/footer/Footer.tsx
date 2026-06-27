"use client";

import Link from "next/link";
import { Camera, Share2, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-charcoal text-white">
      <Container className="py-20">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
          <div>
            <p className="font-heading text-3xl">{siteConfig.shortName}</p>
            <p className="mt-4 max-w-xs text-sm text-white/60">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-4">
              <a href={siteConfig.social.instagram} aria-label="Instagram" className="text-white/70 hover:text-gold">
                <Camera size={20} />
              </a>
              <a href={siteConfig.social.facebook} aria-label="Facebook" className="text-white/70 hover:text-gold">
                <Share2 size={20} />
              </a>
              <a href={siteConfig.social.twitter} aria-label="Twitter" className="text-white/70 hover:text-gold">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-white/50">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/70 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-white/50">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.title} className="text-white/70">
                  {s.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-wider text-white/50">
              Newsletter
            </h3>
            <p className="mt-4 text-sm text-white/60">
              Subscribe for skincare insights and exclusive offers.
            </p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Your email"
                className="h-12 w-full rounded-input border border-white/20 bg-white/5 px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-button bg-gold px-5 text-sm font-medium text-white hover:bg-gold-hover"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.address.line1}, {siteConfig.address.line2}</p>
        </div>
      </Container>
    </footer>
  );
}
