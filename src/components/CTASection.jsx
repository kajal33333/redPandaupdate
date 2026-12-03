
import React from "react";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section
      className="relative flex min-h-[280px] bg-fixed items-center justify-center overflow-hidden bg-cover bg-center px-5 py-16 md:min-h-[350px]"
      style={{
        backgroundImage: "url('/images/red-panda-cta.webp')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="mb-7 text-lg font-semibold leading-relaxed text-white drop-shadow-md md:text-xl">
          Welcome to Red Panda Outpost – a quiet refuge in the Eastern Himalayas
        </p>

        <a
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-md bg-forest-700 px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-forest-800 hover:shadow-xl"
        >
          Book Now
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
};

export default CTASection;
