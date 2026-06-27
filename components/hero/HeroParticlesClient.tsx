"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ParticleScene = dynamic(() => import("./ParticleScene"), {
  ssr: false,
});

export default function HeroParticlesClient() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time mount check for a client-only media query
    if (!reduceMotion) setShow(true);
  }, []);

  if (!show) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(214,184,138,0.25),transparent_60%)]" />
    );
  }

  return (
    <div className="absolute inset-0">
      <ParticleScene />
    </div>
  );
}
