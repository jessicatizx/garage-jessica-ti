import Image from "next/image";

const services = [
  {
    eyebrow: "PROFESSIONAL PHOTOS",
    heading: "We come to you",
    body: "Book our free photo service and we'll come out to shoot your rig. You don't have to lift a finger.",
    image: "/garage-photo.png",
  },
  {
    eyebrow: "LISTING SETUP",
    heading: "Your listing, handled",
    body: "We put the whole listing together and get it in front of buyers across the country.",
    image: "/garage-app.png",
  },
  {
    eyebrow: "PAPERWORK",
    heading: "Bill of sale, done",
    body: "We take care of the bill of sale and whatever else your department or city needs to close it out.",
    image: "/garage-bill.jpeg",
  },
  {
    eyebrow: "DEDICATED SUPPORT",
    heading: "A real person, start to finish",
    body: "You'll have one person on our team, someone who knows fire service, with you the whole way.",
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
