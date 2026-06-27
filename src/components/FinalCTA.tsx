export default function FinalCTA() {
  return (
    <section className="py-24 sm:py-32 bg-[var(--garage-dark)]">
      <div className="max-w-2xl mx-auto px-5 text-center">
        <h2 className="text-[2rem] sm:text-[2.5rem] font-medium text-white tracking-[-0.03em] leading-[1.1]">
          Not sure where to start?
        </h2>
        <p className="mt-5 text-[1.0625rem] text-gray-400 max-w-md mx-auto leading-[1.65]">
          Give our team a call. We&apos;ve helped over 1,000 departments work
          through this, and we&apos;re led by a firefighter who&apos;s been in your boots.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="tel:+15555555555"
            className="px-7 py-3 bg-[var(--garage-orange)] text-white font-medium rounded-[var(--radius-lg)] hover:bg-[var(--garage-orange-hover)] transition-colors text-[15px]"
          >
            Call (555) 555-5555
          </a>
          <a
            href="sms:+15555555555"
            className="px-7 py-3 text-gray-300 font-medium rounded-[var(--radius-lg)] hover:bg-white/10 hover:text-white transition-colors text-[15px]"
          >
            Text us
          </a>
        </div>

        <p className="mt-8 text-[13px] text-gray-500">
          Monday – Friday, 8am – 6pm ET
        </p>
      </div>
    </section>
  );
}
