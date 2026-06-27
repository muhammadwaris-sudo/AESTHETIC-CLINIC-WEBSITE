"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { prefersReducedMotion } from "@/animations/constants";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [skip] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (skip) return;

    const start = performance.now();
    const duration = 2000;

    let raf: number;
    const tick = () => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setHidden(true), 200);
      }
    };
    raf = requestAnimationFrame(tick);

    document.body.style.overflow = "hidden";
    const release = setTimeout(() => {
      document.body.style.overflow = "";
    }, duration + 400);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(release);
      document.body.style.overflow = "";
    };
  }, [skip]);

  if (skip) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center bg-bg transition-opacity duration-500 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-heading text-3xl tracking-wide text-text">
        {siteConfig.shortName}
      </p>
      <div className="mt-6 h-px w-48 overflow-hidden bg-border">
        <div
          className="h-full bg-gold transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-xs tracking-[0.2em] text-text-muted">
        {progress}%
      </p>
    </div>
  );
}
