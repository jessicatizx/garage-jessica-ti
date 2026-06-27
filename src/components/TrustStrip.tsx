export default function TrustStrip() {
  const logos = ["ABC", "NBC", "FOX", "Fire Apparatus", "BBB", "FDIC"];

  return (
    <section className="bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
          <p className="text-[13px] font-normal text-[var(--garage-muted)] whitespace-nowrap">
            Trusted by 1,000+ departments nationwide
          </p>
          <div className="flex items-center gap-7 overflow-x-auto">
            {logos.map((name) => (
              <span
                key={name}
                className="text-[12px] font-medium text-[var(--garage-muted)]/60 whitespace-nowrap tracking-[0.1em] uppercase select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
