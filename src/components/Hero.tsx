"use client";

import HeroCarousel from "./HeroCarousel";

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById("appraisal-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[var(--background)]">
      {/* Centered hero content — generous negative space */}
      <div className="max-w-3xl mx-auto px-6 pt-14 sm:pt-20 pb-2 text-center">
        <p className="text-[13px] font-medium tracking-[0.08em] text-[var(--garage-orange)] uppercase mb-6">
          Your Vehicle's Value
        </p>
        <h1 className="text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] font-medium text-[var(--garage-dark)] leading-[1.05] tracking-[-0.03em]">
          Know what your
          <br />
          vehicle is worth
        </h1>
        <p className="mt-7 text-[1.125rem] text-[var(--garage-secondary)] max-w-xl mx-auto leading-[1.65]">
          Get a free valuation based on what trucks like yours are actually
          selling for, plus a report you can take to your board.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <button
            onClick={scrollToForm}
            className="px-7 py-3 bg-[var(--garage-orange)] text-white font-medium rounded-[var(--radius-lg)] hover:bg-[var(--garage-orange-hover)] transition-colors duration-200 text-[15px]"
          >
            Get my free appraisal
          </button>
          <button className="px-7 py-3 text-[var(--garage-text)] font-medium rounded-[var(--radius-lg)] hover:bg-[var(--garage-light)] transition-colors duration-200 text-[15px]">
            Talk to our experts
          </button>
        </div>
      </div>

      {/* Auto-advancing hero carousel of appraised vehicles */}
      <HeroCarousel />
    </section>
  );
}
