"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";

const loadingSteps = [
  "Analyzing recent sales data...",
  "Comparing similar vehicles...",
  "Adjusting for condition and mileage...",
  "Generating your appraisal...",
];

const tiers = [
  {
    name: "Quick Sale",
    description: "Priced to move. You'll likely hear from buyers within days.",
    price: "$195,000",
    badge: null,
    highlight: false,
  },
  {
    name: "Market Value",
    description: "A fair number based on what the market's doing now.",
    price: "$245,000",
    badge: "Recommended",
    highlight: true,
  },
  {
    name: "Premium",
    description: "Top of the market. It can take a few months to land.",
    price: "$290,000",
    badge: null,
    highlight: false,
  },
];

const comps = [
  { title: "2017 Pierce Enforcer Pumper", mileage: "38,000 mi", price: "$255,000", status: "Listed" },
  { title: "2019 Pierce Velocity Pumper", mileage: "29,000 mi", price: "$310,000", status: "Listed" },
  { title: "2016 E-ONE Cyclone Pumper", mileage: "52,000 mi", price: "$198,000", status: "Sold" },
];

function LoadingInterstitial({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stepDuration = 1100;
    const totalDuration = stepDuration * loadingSteps.length;
    const startTime = Date.now();

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      setProgress(Math.min((elapsed / totalDuration) * 100, 100));
      setCurrentStep(Math.min(Math.floor(elapsed / stepDuration), loadingSteps.length - 1));

      if (elapsed >= totalDuration) {
        clearInterval(progressInterval);
        setTimeout(onComplete, 400);
      }
    }, 50);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="max-w-sm w-full px-5">
        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[var(--garage-orange-subtle)] flex items-center justify-center">
            <svg className="w-6 h-6 text-[var(--garage-orange)] animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
          <h2 className="text-[1.0625rem] font-medium text-[var(--garage-dark)]">
            Calculating your appraisal
          </h2>
        </div>

        <div className="space-y-2.5 mb-6">
          {loadingSteps.map((step, i) => (
            <div
              key={i}
              className={`flex items-center gap-2.5 transition-opacity duration-300 ${
                i <= currentStep ? "opacity-100" : "opacity-25"
              }`}
            >
              {i < currentStep ? (
                <div className="w-4.5 h-4.5 rounded-full bg-[var(--garage-green)] flex items-center justify-center shrink-0 animate-check-in">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              ) : i === currentStep ? (
                <div className="w-4.5 h-4.5 rounded-full border-2 border-[var(--garage-orange)] flex items-center justify-center shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--garage-orange)] animate-pulse" />
                </div>
              ) : (
                <div className="w-4.5 h-4.5 rounded-full border-2 border-gray-200 shrink-0" />
              )}
              <span className={`text-[13px] ${i <= currentStep ? "text-[var(--garage-dark)]" : "text-gray-300"}`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="w-full bg-gray-100 rounded-full h-1">
          <div
            className="bg-[var(--garage-orange)] h-1 rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function AppraisalResult() {
  return (
    <div className="animate-fade-in-up">
      <div className="max-w-3xl mx-auto px-6 pt-16 pb-10">
        <div className="text-center">
          <p className="text-[12px] font-medium tracking-[0.1em] text-[var(--garage-orange)] uppercase mb-3">
            Your Appraisal
          </p>
          <h1 className="text-[2rem] sm:text-[2.5rem] font-medium text-[var(--garage-dark)] tracking-[-0.03em]">
            2018 Pierce Enforcer Pumper
          </h1>
          <div className="flex items-center justify-center gap-2 mt-4">
            {["Good Condition", "42,000 mi", "4WD"].map((tag) => (
              <span key={tag} className="px-2.5 py-1 border border-[var(--garage-border)] text-[12px] font-normal text-[var(--garage-muted)] rounded-full">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-[13px] text-[var(--garage-muted)] mt-4">
            Based on 47 similar vehicles sold in the last 12 months
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-10">
        <div className="grid sm:grid-cols-3 gap-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-[var(--radius-xl)] p-6 border transition-colors ${
                tier.highlight
                  ? "border-[var(--garage-orange)] bg-[var(--garage-orange-subtle)]"
                  : "border-[var(--garage-border)] bg-[var(--background)]"
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-[var(--garage-green)] text-white text-[10px] font-medium rounded-full">
                  {tier.badge}
                </span>
              )}
              <div className="text-center pt-1">
                <p className="text-[13px] font-medium text-[var(--garage-dark)]">
                  {tier.name}
                </p>
                <p className="text-[1.875rem] font-medium text-[var(--garage-dark)] my-2 tracking-[-0.02em]">
                  {tier.price}
                </p>
                <p className="text-[12px] text-[var(--garage-muted)] leading-relaxed">
                  {tier.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-10">
        <div className="bg-[var(--garage-light)] rounded-[var(--radius-xl)] p-6 sm:p-8">
          <h3 className="text-[1.0625rem] font-medium text-[var(--garage-dark)] mb-1">
            Similar rigs on the market
          </h3>
          <p className="text-[13px] text-[var(--garage-muted)] mb-5">
            Here's how yours stacks up against others listed or recently sold.
          </p>

          <div className="grid sm:grid-cols-3 gap-3">
            {comps.map((comp) => (
              <div
                key={comp.title}
                className="bg-[var(--background)] rounded-[var(--radius-lg)] border border-[var(--garage-border)] p-4 hover:border-[var(--garage-muted)] transition-colors cursor-pointer"
              >
                <div className="w-full h-24 bg-[var(--garage-light)] rounded-[var(--radius-md)] mb-3 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--garage-muted)]/40" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                  </svg>
                </div>
                <p className="text-[13px] font-medium text-[var(--garage-dark)]">{comp.title}</p>
                <p className="text-[12px] text-[var(--garage-muted)] mt-0.5 mb-2">{comp.mileage}</p>
                <div className="flex items-center justify-between">
                  <p className="text-[15px] font-medium text-[var(--garage-dark)]">{comp.price}</p>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    comp.status === "Sold" ? "bg-[var(--garage-light)] text-[var(--garage-muted)]" : "bg-[var(--garage-orange-subtle)] text-[var(--garage-green)]"
                  }`}>
                    {comp.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-20">
        <div className="bg-[var(--background)] rounded-[var(--radius-xl)] border border-[var(--garage-border)] p-6 sm:p-8 text-center">
          <p className="text-[15px] text-[var(--garage-secondary)] mb-6 leading-[1.65] max-w-lg mx-auto">
            We&apos;ve emailed your full report. Pass it to your team or bring it to your next board meeting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button className="w-full sm:w-auto px-7 py-3 bg-[var(--garage-orange)] text-white font-medium rounded-[var(--radius-lg)] hover:bg-[var(--garage-orange-hover)] transition-colors text-[15px]">
              List on Garage
            </button>
            <button className="w-full sm:w-auto px-7 py-3 border border-[var(--garage-border)] text-[var(--garage-dark)] font-medium rounded-[var(--radius-lg)] hover:border-[var(--garage-dark)] transition-colors text-[15px]">
              Download your report
            </button>
            <button className="w-full sm:w-auto px-7 py-3 text-[var(--garage-muted)] font-medium rounded-[var(--radius-lg)] hover:text-[var(--garage-dark)] transition-colors text-[14px]">
              Talk to our team
            </button>
          </div>

          <p className="mt-5 text-[13px] text-[var(--garage-muted)]">
            Not ready yet?{" "}
            <button className="text-[var(--garage-orange)] hover:underline font-medium">
              We&apos;ll keep your appraisal on file.
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AppraisalResultPage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[var(--background)]">
        {loading ? (
          <LoadingInterstitial onComplete={() => setLoading(false)} />
        ) : (
          <AppraisalResult />
        )}
      </main>
    </>
  );
}
