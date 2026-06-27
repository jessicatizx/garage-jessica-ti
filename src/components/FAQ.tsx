"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How accurate is the appraisal?",
    a: "We base every number on what trucks like yours are actually selling for across our marketplace, then our team gives it a look before it goes out. It reflects where the market is right now.",
  },
  {
    q: "What affects my vehicle's value?",
    a: "Mileage, age, condition, and how it's equipped all play a part. So does what buyers in your area and around the country are paying for similar rigs.",
  },
  {
    q: "Is there any cost or commitment?",
    a: "None. The appraisal is free and you're never on the hook to sell. Plenty of chiefs run one just for budgeting or to make their case to the board.",
  },
  {
    q: "Can I sell through Garage after my appraisal?",
    a: "You can, and if you do, we handle the heavy lifting. No pressure though. A lot of departments sit on their number for months before they decide to list.",
  },
  {
    q: "How long is my appraisal good for?",
    a: "The market moves, so if it's been more than 90 days, it's worth running a fresh one. You can do that any time, free.",
  },
  {
    q: "Who reviews the appraisal?",
    a: "Real people who know this equipment. Our team checks every number against the market, so you're not just trusting a computer.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 sm:py-32 bg-[var(--garage-light)]">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[12px] font-medium tracking-[0.1em] text-[var(--garage-orange)] uppercase mb-3">
            FAQs
          </p>
          <h2 className="text-[2rem] sm:text-[2.25rem] font-medium text-[var(--garage-dark)] tracking-[-0.03em]">
            Common questions
          </h2>
        </div>

        <div className="divide-y divide-[var(--garage-border)] border-t border-b border-[var(--garage-border)]">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between py-4 text-left group"
              >
                <span className="text-[15px] font-medium text-[var(--garage-dark)] pr-4 group-hover:text-[var(--garage-orange)] transition-colors">
                  {faq.q}
                </span>
                <svg
                  className={`w-4 h-4 text-[var(--garage-muted)] shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-45" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="pb-5 text-[15px] text-[var(--garage-secondary)] leading-[1.65] animate-fade-in-up">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
