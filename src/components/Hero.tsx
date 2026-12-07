import { MapPin } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[650px] w-full overflow-hidden bg-[#14291f]"
    >
      {/* Background Video */}
        <video
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    >
      <source src="/images/panda-banner-video.mp4" type="video/mp4" />
    </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/65" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center sm:px-8">

        {/* Location */}
        <div
          className="mb-6 flex items-center gap-2"
          style={{
            animation: 'heroFadeUp 0.8s ease-out both',
          }}
        >
          <MapPin size={17} className="shrink-0 text-orange-300" />

          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white sm:text-sm sm:tracking-[0.35em]">
            Singalila National Park · India-Nepal Border
          </p>
        </div>

        {/* Main Heading */}
        <h1
          className="max-w-5xl font-serif text-5xl font-medium leading-[1.08] text-white sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            animation: 'heroFadeUp 0.8s ease-out 0.2s both',
          }}
        >
          Red Panda Outpost
        </h1>

        {/* Decorative Divider */}
        <div className="my-7 flex items-center gap-4">
          <span className="h-px w-12 bg-orange-300/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
          <span className="h-px w-12 bg-orange-300/70" />
        </div>

        {/* Description */}
        <p
          className="max-w-2xl text-base font-light leading-relaxed text-white/90 sm:text-lg md:text-xl"
          style={{
            animation: 'heroFadeUp 0.8s ease-out 0.4s both',
          }}
        >
          A wilderness homestay on the misty ridges of Jaubari — your gateway
          to the elusive red panda in the Eastern Himalayas.
        </p>

        {/* CTA Buttons */}
        <div
          className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row"
          style={{
            animation: 'heroFadeUp 0.8s ease-out 0.6s both',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('tours')}
            className="rounded-sm bg-orange-700 px-8 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-800 hover:shadow-lg"
          >
            Explore Red Panda Tours
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('accommodation')}
            className="rounded-sm border border-white/60 bg-white/5 px-8 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
          >
            View Accommodation
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('tours')}
        aria-label="Scroll to explore tours"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-white/70">
          Scroll
        </span>

        <div className="h-12 w-px animate-pulse bg-gradient-to-b from-white/70 to-transparent" />
      </button>

      {/* Fade-in Animation */}
      <style jsx>{`
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}