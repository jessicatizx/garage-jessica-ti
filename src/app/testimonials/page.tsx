import Image from "next/image";
import Navbar from "@/components/Navbar";

const videos = [
  {
    quote:
      "Within a day of listing for free on Garage, we started receiving questions, and within four days we sold our truck.",
    name: "Deputy Fire Chief Glenn Johnson",
    org: "Auburn Fire Rescue Department, Massachusetts",
    image: "/testimonial-glenn.png",
  },
  {
    quote:
      "Having an online platform like Garage changes the game. The freight pickup experience was easy.",
    name: "Fire Chief Michael LaChance",
    org: "Burlington Fire Department, Vermont",
    image: "/testimonial-britt.png",
  },
];

// NOTE: Sample data — replace with real department stories and photos.
const stories = [
  {
    department: "Auburn Fire Rescue, MA",
    headline: "How Auburn turned a retiring engine into $312,000",
    image: "/garage-photo.png",

  },
  {
    department: "Burlington Fire Dept, VT",
    headline: "Burlington sold a rescue truck without leaving the station",
    image: "/garage-app.png",

  },
  {
    department: "Elsah-Salem FPD, IL",
    headline: "A small district found a buyer 1,200 miles away",
    image: "/firefighter-1.jpg",

  },
  {
    department: "Kent County EMS, MI",
    headline: "One ambulance sale funded two new medic units",
    image: "/firefighter-2.webp",

  },
  {
    department: "Pueblo Fire, CO",
    headline: "Pueblo sold a 2009 ladder truck in 11 days",
    image: "/firefighter-3.webp",

  },
  {
    department: "Madison Fire Dept, WI",
    headline: "How Madison cleared their lot and equipped a neighboring crew",
    image: "/firefighter-4.jpeg",

  },
];

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[var(--background)]">
        {/* Header */}
        <section className="max-w-3xl mx-auto px-6 pt-20 sm:pt-28 pb-12 text-center">
          <p className="text-[13px] font-medium tracking-[0.08em] text-[var(--garage-orange)] uppercase mb-6">
            Testimonials
          </p>
          <h1 className="text-[2.5rem] sm:text-[3.25rem] font-medium text-[var(--garage-dark)] leading-[1.08] tracking-[-0.03em]">
            What departments say
            <br />
            about working with us
          </h1>
          <p className="mt-6 text-[1.125rem] text-[var(--garage-secondary)] max-w-xl mx-auto leading-[1.65]">
            Hear from the chiefs who have sold through Garage, in their own
            words. Real departments, real results you can bring to your board.
          </p>
        </section>

        {/* Video thumbnails */}
        <section className="max-w-5xl mx-auto px-6 pb-24 sm:pb-32">
          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-12">
            {videos.map((video) => (
              <div key={video.name} className="group">
                {/* Video thumbnail */}
                <button className="relative w-full aspect-[4/3] rounded-[var(--radius-2xl)] overflow-hidden block text-left">
                  <Image
                    src={video.image}
                    alt={`${video.name}, ${video.org}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />

                  {/* Play control bottom-left */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-3">
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white/95 transition-transform duration-300 group-hover:scale-105">
                      <svg className="w-4 h-4 text-[var(--garage-dark)] translate-x-[1px]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 4.2a1 1 0 011.02.05l8 5a1 1 0 010 1.7l-8 5A1 1 0 016 15V5a1 1 0 01.3-.8z" />
                      </svg>
                    </span>
                    <span className="text-white font-medium text-[14px] drop-shadow-sm">
                      Watch video
                    </span>
                  </div>
                </button>

                {/* Quote + attribution below the image */}
                <div className="mt-6">
                  <svg className="w-7 h-7 text-[var(--garage-orange)] mb-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9.5 7C7 7 5 9 5 11.5V18h6v-6H8c0-1.5 1-2.5 2.5-2.5V7zm9 0C16 7 14 9 14 11.5V18h6v-6h-3c0-1.5 1-2.5 2.5-2.5V7z" />
                  </svg>
                  <p className="text-[1.25rem] sm:text-[1.375rem] font-medium text-[var(--garage-dark)] leading-[1.35] tracking-[-0.01em] max-w-md">
                    {video.quote}
                  </p>
                  <p className="mt-4 text-[14px] font-medium text-[var(--garage-dark)]">
                    {video.name}
                  </p>
                  <p className="text-[14px] text-[var(--garage-muted)]">
                    {video.org}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recovered value stories — layout inspired by Dovetail grid */}
        <section className="max-w-6xl mx-auto px-6 pb-16 sm:pb-24">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
            <div>
              <p className="text-[13px] font-medium tracking-[0.08em] text-[var(--garage-orange)] uppercase mb-3">
                Their Stories
              </p>
              <h2 className="text-[1.75rem] sm:text-[2.25rem] font-medium text-[var(--garage-dark)] tracking-[-0.03em] leading-[1.1]">
                How departments put Garage to work
              </h2>
            </div>
            <span className="inline-flex items-center self-start sm:self-auto px-2.5 py-1 rounded-full border border-[var(--garage-border)] text-[11px] font-medium text-[var(--garage-muted)] uppercase tracking-[0.06em]">
              Sample data
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
            {stories.map((story) => (
              <button key={story.department} className="group text-left">
                <div className="relative w-full aspect-[4/3] rounded-[var(--radius-2xl)] overflow-hidden">
                  <Image
                    src={story.image}
                    alt={story.department}
                    fill
                    sizes="(max-width: 1024px) 50vw, 360px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 text-white font-medium text-[13px] tracking-wide drop-shadow-sm">
                    {story.department}
                  </p>
                </div>
                <p className="mt-3 text-[16px] font-medium text-[var(--garage-dark)] leading-[1.4] max-w-xs">
                  {story.headline}
                  <span className="inline-block ml-1 text-[var(--garage-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                    ↘
                  </span>
                </p>
              </button>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
