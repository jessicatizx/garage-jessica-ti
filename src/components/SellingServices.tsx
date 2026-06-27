import Image from "next/image";

const services = [
  {
    eyebrow: "PROFESSIONAL PHOTOS",
    heading: "Shot on location",
    body: "Book our free photo service and we'll come out to photograph your vehicle. You don't have to lift a finger.",
    cta: "Book a photo shoot",
    image: "/garage-photo.png",
  },
  {
    eyebrow: "LISTING SETUP",
    heading: "Listed and live",
    body: "We put the whole listing together and get it in front of buyers across the country.",
    cta: "See a sample listing",
    image: "/garage-app.png",
  },
  {
    eyebrow: "PAPERWORK",
    heading: "Signed and closed",
    body: "We handle the bill of sale and whatever else your department or city needs to close it out.",
    cta: "Learn more",
    image: "/garage-bill.jpeg",
  },
  {
    eyebrow: "DEDICATED SUPPORT",
    heading: "A real person, start to finish",
    body: "You'll have one point of contact on our team who knows the industry, with you the whole way.",
    cta: "Meet the team",
    image: "/garage-always.png",
  },
];

export default function SellingServices() {
  return (
    <section className="py-28 sm:py-36 bg-[var(--background)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="divide-y divide-[var(--garage-border)]">
          {services.map((service, i) => (
            <div
              key={service.eyebrow}
              className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center py-20 sm:py-28 first:pt-0 last:pb-0"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="text-[12px] font-medium tracking-[0.12em] text-[var(--garage-orange)] uppercase mb-4">
                  {service.eyebrow}
                </p>
                <h3 className="text-[1.875rem] sm:text-[2.25rem] font-medium text-[var(--garage-dark)] mb-4 tracking-[-0.03em] leading-[1.1]">
                  {service.heading}
                </h3>
                <p className="text-[16px] sm:text-[17px] text-[var(--garage-secondary)] leading-[1.65] max-w-md">
                  {service.body}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[var(--garage-orange)] border border-[var(--garage-orange)] rounded-full hover:bg-[var(--garage-orange)] hover:text-white transition-colors duration-200">
                  {service.cta}
                </button>
              </div>
              <div className={`flex items-center justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative w-full aspect-[4/3] bg-[var(--garage-light)] rounded-[var(--radius-2xl)] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.heading}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
