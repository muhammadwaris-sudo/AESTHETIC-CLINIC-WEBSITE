"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
        scrolled
          ? "bg-bg/80 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <Container>
        <nav
          className={cn(
            "flex items-center justify-between transition-all duration-500",
            scrolled ? "h-[70px]" : "h-[90px]"
          )}
          aria-label="Primary"
        >
          <Link
            href="/"
            className={cn(
              "font-heading transition-all duration-500",
              scrolled ? "text-xl" : "text-2xl"
            )}
          >
            {siteConfig.shortName}
          </Link>

          <ul className="hidden items-center gap-10 lg:flex">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative text-sm font-medium text-text-secondary transition-colors hover:text-text"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href="#contact" size="md">
              Book Consultation
            </Button>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </Container>

      <div
        className={cn(
          "fixed inset-0 top-0 z-[90] flex flex-col bg-bg transition-all duration-500 lg:hidden",
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        )}
      >
        <ul className="flex flex-1 flex-col items-center justify-center gap-8">
          {siteConfig.nav.map((item, i) => (
            <li
              key={item.href}
              className={cn(
                "transition-all duration-500",
                menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: menuOpen ? `${i * 80}ms` : "0ms" }}
            >
              <Link
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-heading text-3xl"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Button href="#contact" onClick={() => setMenuOpen(false)}>
              Book Consultation
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
}
