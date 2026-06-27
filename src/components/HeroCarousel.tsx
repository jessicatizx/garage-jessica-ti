"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const slides = [
  { src: "/hero-v2-ambulance.png", alt: "Appraised ambulance, a 2021 Ford Transit" },
  { src: "/hero-v2-firetruck.png", alt: "Appraised fire truck, a 2018 Pierce Enforcer Pumper" },
  { src: "/hero-v2-dumptruck.jpg", alt: "Appraised dump truck, a 2021 International HX" },
];

const INTERVAL = 4500;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);

  const goTo = useCallback((i: number) => {
    setActive(((i % slides.length) + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div className="relative max-w-6xl mx-auto px-6 pb-4">
      <div className="relative w-full aspect-[3/2] sm:aspect-[16/9]">
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="(max-width: 1152px) 100vw, 1152px"
            className={`object-contain transition-opacity duration-700 ease-in-out ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Slide indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            onClick={() => goTo(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === active}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === active
                ? "w-6 bg-[var(--garage-orange)]"
                : "w-1.5 bg-[var(--garage-border)] hover:bg-[var(--garage-muted)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
