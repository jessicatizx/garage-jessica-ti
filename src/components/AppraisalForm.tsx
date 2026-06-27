"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const cyclingVehicles = ["fire truck", "ambulance", "dump truck"];

const vehicleCategories = ["Fire Truck", "Ambulance", "Rescue Vehicle", "Tanker", "Aerial/Ladder", "Brush Truck", "Command Vehicle"];
const years = Array.from({ length: 40 }, (_, i) => String(2026 - i));
const vehicleTypes = ["Pumper", "Engine", "Aerial", "Platform", "Quint", "Rescue", "Tanker/Tender", "Wildland", "Type I", "Type III"];
const bodies = ["Custom", "Commercial", "Mini-Pumper"];
const chassisOptions = ["Pierce", "E-ONE", "Spartan", "Freightliner", "International", "KME", "Rosenbauer", "Sutphen", "Ford", "Chevrolet"];

const fieldBase =
  "w-full px-3.5 py-2.5 text-[14px] text-[var(--garage-text)] rounded-[var(--radius-lg)] bg-[var(--garage-light)] border border-transparent shadow-[inset_0_0_0_1px_rgba(0,0,0,0.02)] transition-all duration-150 placeholder:text-[var(--garage-muted)] hover:bg-[#efece6] focus:bg-[var(--background)] focus:border-[var(--garage-orange)] focus:ring-4 focus:ring-[var(--garage-orange)]/10 focus:outline-none";

function SelectField({ label, value, onChange, options, placeholder, required }: {
  label: string; value: string; onChange: (v: string) => void; options: string[]; placeholder: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[13px] font-normal text-[var(--garage-secondary)] mb-1.5">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${fieldBase} appearance-none pr-9 cursor-pointer ${value ? "" : "text-[var(--garage-muted)]"}`}
          required={required}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o} value={o} className="text-[var(--garage-text)]">{o}</option>)}
        </select>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--garage-muted)]"
          fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = "text", required, optional }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean; optional?: boolean;
}) {
  return (
    <div>
      <label className="block text-[13px] font-normal text-[var(--garage-secondary)] mb-1.5">
        {label}
        {optional && <span className="text-[var(--garage-muted)] font-normal ml-1">(optional)</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={fieldBase}
        required={required}
      />
    </div>
  );
}

export default function AppraisalForm() {
  const router = useRouter();
  const [step, setStep] = useState<"vehicle" | "contact">("vehicle");
  const [vehicleIndex, setVehicleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setVehicleIndex((i) => (i + 1) % cyclingVehicles.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);
  const [formData, setFormData] = useState({
    category: "", year: "", vehicleType: "", body: "", chassis: "", model: "", mileage: "", fourWD: false,
    email: "", firstName: "", lastName: "", phone: "", orgType: "", hearAbout: "",
  });

  const update = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleVehicleSubmit = (e: React.FormEvent) => { e.preventDefault(); setStep("contact"); };
  const handleContactSubmit = (e: React.FormEvent) => { e.preventDefault(); router.push("/appraisal/result"); };

  return (
    <section id="appraisal-form" className="py-24 sm:py-32 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — copy */}
          <div className="lg:sticky lg:top-24">
            <h2 className="text-[2rem] sm:text-[2.5rem] font-medium text-[var(--garage-dark)] leading-[1.1] tracking-[-0.03em]">
              How much is my{" "}
              <span
                key={vehicleIndex}
                className="text-[var(--garage-orange)] inline-block animate-fade-in-up"
              >
                {cyclingVehicles[vehicleIndex]}
              </span>{" "}
              worth?
            </h2>
            <p className="mt-5 text-[1.0625rem] text-[var(--garage-secondary)] leading-[1.65] max-w-md">
              Tell us about your vehicle and get a free valuation in seconds.
              We&apos;ll send a report you can pass along to your team.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { title: "Free, no commitment", desc: "Get your number with no obligation to sell." },
                { title: "Built for your board", desc: "A clean PDF report you can bring to your next meeting." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <svg className="w-4 h-4 text-[var(--garage-green)] mt-1 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-[14px] font-medium text-[var(--garage-dark)]">{item.title}</p>
                    <p className="text-[13px] text-[var(--garage-muted)] mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form card */}
          <div className="bg-[var(--background)] rounded-[var(--radius-xl)] border border-[var(--garage-border)] p-6 sm:p-8">
            {/* Progress */}
            <div className="flex items-center gap-2.5 mb-6">
              <div className={`flex items-center gap-1.5 text-[12px] font-medium ${step === "vehicle" ? "text-[var(--garage-orange)]" : "text-[var(--garage-green)]"}`}>
                <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] font-medium ${step === "vehicle" ? "bg-[var(--garage-orange)] text-white" : "bg-[var(--garage-green)] text-white"}`}>
                  {step === "contact" ? (
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  ) : "1"}
                </span>
                Vehicle
              </div>
              <div className="flex-1 h-px bg-[var(--garage-border)]" />
              <div className={`flex items-center gap-1.5 text-[12px] font-medium ${step === "contact" ? "text-[var(--garage-orange)]" : "text-[var(--garage-muted)]"}`}>
                <span className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] font-medium ${step === "contact" ? "bg-[var(--garage-orange)] text-white" : "bg-[var(--garage-light)] text-[var(--garage-muted)]"}`}>
                  2
                </span>
                Details
              </div>
            </div>

            {step === "vehicle" ? (
              <form onSubmit={handleVehicleSubmit}>
                <h3 className="text-[1.0625rem] font-medium text-[var(--garage-dark)]">
                  Vehicle details
                </h3>
                <p className="text-[13px] text-[var(--garage-muted)] mb-5 mt-1">
                  Most chiefs know this off the top of their head.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <SelectField label="Vehicle category" value={formData.category} onChange={(v) => update("category", v)} options={vehicleCategories} placeholder="Select category" required />
                  <SelectField label="Year" value={formData.year} onChange={(v) => update("year", v)} options={years} placeholder="Select year" required />
                  <SelectField label="Vehicle type" value={formData.vehicleType} onChange={(v) => update("vehicleType", v)} options={vehicleTypes} placeholder="Select type" />
                  <SelectField label="Body" value={formData.body} onChange={(v) => update("body", v)} options={bodies} placeholder="Select body" />
                  <SelectField label="Chassis" value={formData.chassis} onChange={(v) => update("chassis", v)} options={chassisOptions} placeholder="Select chassis" />
                  <InputField label="Model" value={formData.model} onChange={(v) => update("model", v)} placeholder="e.g. Enforcer" />
                  <InputField label="Mileage" value={formData.mileage} onChange={(v) => update("mileage", v)} placeholder="e.g. 42,000" />
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.fourWD}
                        onChange={(e) => update("fourWD", e.target.checked)}
                        className="w-3.5 h-3.5 rounded border-[var(--garage-border)] text-[var(--garage-orange)] focus:ring-[var(--garage-orange)]"
                      />
                      <span className="text-[14px] font-normal text-[var(--garage-text)]">4WD</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 py-3 bg-[var(--garage-orange)] text-white font-medium rounded-[var(--radius-md)] hover:bg-[var(--garage-orange-hover)] transition-colors text-[15px]"
                >
                  Continue
                </button>
              </form>
            ) : (
              <form onSubmit={handleContactSubmit}>
                <h3 className="text-[1.0625rem] font-medium text-[var(--garage-dark)]">
                  Where should we send your report?
                </h3>
                <p className="text-[13px] text-[var(--garage-muted)] mb-5 mt-1">
                  We&apos;ll send your report here. We never share your info.
                </p>

                <div className="space-y-4">
                  <InputField label="Email" value={formData.email} onChange={(v) => update("email", v)} placeholder="chief@department.gov" type="email" required />
                  <div className="grid grid-cols-2 gap-3">
                    <InputField label="First name" value={formData.firstName} onChange={(v) => update("firstName", v)} required />
                    <InputField label="Last name" value={formData.lastName} onChange={(v) => update("lastName", v)} required />
                  </div>
                  <InputField label="Cell number" value={formData.phone} onChange={(v) => update("phone", v)} placeholder="(555) 555-5555" type="tel" optional />
                  <SelectField label="Organization type" value={formData.orgType} onChange={(v) => update("orgType", v)} options={["Fire Department", "EMS/Ambulance Service", "Municipality", "Private Company", "Other"]} placeholder="Select type" />
                  <SelectField label="How did you hear about us?" value={formData.hearAbout} onChange={(v) => update("hearAbout", v)} options={["Another fire department", "News/media coverage", "Trade publication", "Industry event", "Online search", "Social media", "Other"]} placeholder="Select one" />
                </div>

                <div className="flex gap-2.5 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep("vehicle")}
                    className="px-5 py-3 text-[var(--garage-secondary)] font-medium rounded-[var(--radius-md)] hover:bg-[var(--garage-light)] transition-colors text-[14px]"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-[var(--garage-orange)] text-white font-medium rounded-[var(--radius-md)] hover:bg-[var(--garage-orange-hover)] transition-colors text-[15px]"
                  >
                    Get my appraisal
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
