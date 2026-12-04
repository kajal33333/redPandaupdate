import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Popup from "./popup";

const CTASection = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <section
        className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-fixed bg-cover bg-center px-5 py-16 md:min-h-[350px]"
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

          <button
            type="button"
            onClick={() => setShowPopup(true)}
            className="group inline-flex items-center gap-2 rounded-md bg-rust-500 px-7 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-rust-600 hover:shadow-xl"
          >
            Book Now
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </section>

      {/* Safari Enquiry Popup */}
      {showPopup && (
        <Popup
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
};

export default CTASection;