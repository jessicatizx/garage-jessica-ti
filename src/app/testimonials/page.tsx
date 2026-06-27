import Image from "next/image";
import Navbar from "@/components/Navbar";

const videos = [
  {
    name: "Deputy Fire Chief Glenn Johnson",
    org: "Auburn Fire Rescue Department, Massachusetts",
    image: "/testimonial-glenn.png",
  },
  {
    name: "Fire Chief Britt Ewalt",
    org: "Elsah-Salem Fire Protection District, Illinois",
    image: "/testimonial-britt.png",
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
          <div className="grid sm:grid-cols-2 gap-5">
            {videos.map((video) => (
              <button
                key={video.name}
                className="group relative aspect-[4/3] rounded-[var(--radius-2xl)] overflow-hidden text-left"
              >
                <Image
                  src={video.image}
                  alt={`${video.name}, ${video.org}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Gradient scrim for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />

                {/* Name + org top-left */}
                <div className="absolute top-5 left-5 right-5">
                  <p className="text-white font-medium text-[15px] leading-snug drop-shadow-sm">
                    {video.name}
                  </p>
                  <p className="text-white/80 text-[13px] leading-snug mt-0.5 drop-shadow-sm">
                    {video.org}
                  </p>
                </div>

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
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
