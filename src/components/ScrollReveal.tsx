"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function ScrollReveal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const viewportHeight = window.innerHeight;

      const scrolled = -rect.top;
      const totalScrollable = sectionHeight - viewportHeight;

      if (scrolled < 0) {
        setScrollProgress(0);
      } else if (scrolled > totalScrollable) {
        setScrollProgress(1);
      } else {
        setScrollProgress(scrolled / totalScrollable);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Phase 1 (0–0.4): Image scales down slightly and settles
  // Phase 2 (0.4–0.8): Text fades in on the right
  // Phase 3 (0.8–1.0): Hold, then scroll out

  const imageOpacity = Math.min(scrollProgress / 0.15, 1);
  const imageScale = 1.05 - Math.min(scrollProgress / 0.4, 1) * 0.05;

  const textProgress = Math.max(0, Math.min((scrollProgress - 0.25) / 0.3, 1));
  const textOpacity = textProgress;
  const textTranslateY = (1 - textProgress) * 40;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "180vh" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Full viewport image container */}
        <div
          className="absolute inset-0 transition-none"
          style={{
            opacity: imageOpacity,
            transform: `scale(${imageScale})`,
          }}
        >
          <div className="absolute inset-0 bg-white" />
          <Image
            src="/garage-final-orange.png"
            alt="Fire truck"
            fill
            className="object-cover object-center"
            style={{ filter: "brightness(0.92)" }}
            priority
            sizes="100vw"
          />
        </div>

        {/* Text overlay — plain text on the left, sitting in the open space
            between the water spray and the ground (no card) */}
        <div className="absolute inset-0 z-10">
          <div className="max-w-6xl mx-auto px-5 h-full">
            <div
              className="absolute left-5 sm:left-8 lg:left-[max(2rem,calc((100%-72rem)/2+1.25rem))] bottom-[14%] max-w-md transition-none"
              style={{
                opacity: textOpacity,
                transform: `translateY(${textTranslateY}px)`,
              }}
            >
              <h2 className="text-[2rem] sm:text-[2.75rem] font-medium text-[var(--garage-dark)] leading-[1.08] tracking-[-0.03em]">
                When you&apos;re ready,
                <br />
                we handle the rest.
              </h2>
              <p className="mt-4 text-[16px] sm:text-[17px] text-[var(--garage-secondary)] leading-[1.65] max-w-sm">
                From photos to paperwork, our team takes care of it so you
                don&apos;t have to.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
