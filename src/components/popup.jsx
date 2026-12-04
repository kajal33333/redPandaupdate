
import React, { useState } from "react";
import { X } from "lucide-react";

const POPUP_IMAGE = "/images/popup-red-panda.webp";

export default function SafariEnquiryPopup({ onClose }) {
  const [isOpen, setIsOpen] = useState(true);

  const closePopup = () => {
    if (onClose) {
      onClose();
    } else {
      setIsOpen(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    closePopup();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/75 px-4 py-6 backdrop-blur-sm">

      {/* Popup */}
      <div
        style={{ backgroundImage: `url(${POPUP_IMAGE})` }}
        className="relative my-auto w-full max-w-[600px] overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat shadow-2xl"
      >

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 px-5 py-9 sm:px-8 sm:py-10 md:px-10">

          {/* Close Button */}
          <button
            onClick={closePopup}
            aria-label="Close popup"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white transition hover:bg-[#c75c2a]"
          >
            <X size={20} />
          </button>

          {/* Heading */}
          <div className="mb-7 border-l-[4px] border-[#c75c2a] pl-4 pr-8">
            <h2 className="font-serif text-2xl font-bold leading-snug text-white sm:text-3xl md:text-4xl">
              Planning for a safari,
              <br className="hidden sm:block" /> why not do it in style..!!
            </h2>
          </div>

          {/* Enquiry Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="h-14 w-full rounded-md border border-white/90 bg-black/35 px-3 text-sm text-white outline-none placeholder:text-white focus:border-[#c75c2a] focus:ring-1 focus:ring-[#c75c2a]"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="h-14 w-full rounded-md border border-white/90 bg-black/35 px-3 text-sm text-white outline-none placeholder:text-white focus:border-[#c75c2a] focus:ring-1 focus:ring-[#c75c2a]"
            />

            <input
              type="tel"
              name="mobile"
              placeholder="Mobile"
              required
              className="h-14 w-full rounded-md border border-white/90 bg-black/35 px-3 text-sm text-white outline-none placeholder:text-white focus:border-[#c75c2a] focus:ring-1 focus:ring-[#c75c2a]"
            />

            <textarea
              name="enquiry"
              placeholder="Enquire"
              required
              rows="2"
              className="min-h-[56px] w-full resize-y rounded-md border border-white/90 bg-black/35 px-3 py-3 text-sm text-white outline-none placeholder:text-white focus:border-[#c75c2a] focus:ring-1 focus:ring-[#c75c2a]"
            />

            {/* Submit Button */}
            <div className="flex justify-center pt-1">
              <button
                type="submit"
               className="rounded-md bg-rust-500 px-8 py-2.5 text-sm font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 hover:bg-rust-600 hover:shadow-lg"
              >
                Submit
              </button>
            </div>

          </form>
        </div>
      </div>


    </div>
  );
}
