



import {
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    {
      label: "Pugdundee Safaris",
      href: "https://www.pugdundeesafaris.com/",
    },
    {
      label: "Tiger Safari in India",
      href: "https://www.pugdundeesafaris.com/tiger-safari-in-india",
    },
    {
      label: "Wildlife Tour in India",
      href: "https://www.pugdundeesafaris.com/wildlife-tour-in-india",
    },
    {
      label: "Sustainability at Pugdundee",
      href: "https://www.pugdundeesafaris.com/sustainability-at-pugdundee",
    },
  ];

  const usefulLinks = [
    {
      label: "Sustainability",
      href: "/sustainability",
    },
    {
      label: "Gallery",
      href: "/gallery",
    },
    {
      label: "Blog",
      href: "https://www.redpandaoutpost.com/blog/",

    },
    {
      label: "How to reach",
      href: "/how-to-reach"
=
    },

  ];

  const socialLinks = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/",
      Icon: Facebook,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/",
      Icon: Instagram,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      Icon: Linkedin,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/",
      Icon: Youtube,
    },
  ];

  return (
    <footer className="bg-stone-dark ">

      {/* About Pugdundee Safaris (white strip) */}
      {/* About Pugdundee Safaris (white strip) */}
      <div className="bg-white px-6 py-5 text-center md:py-6">
        <div className="mx-auto max-w-5xl">
          <h3 className="font-serif text-xl font-bold text-[#293b2d] md:text-2xl">
            About Pugdundee Safaris
          </h3>

          <p className="mt-1.5 text-sm leading-6 text-[#293b2d]">
            Pugdundee Safaris brings together responsible travel and meaningful
            wilderness encounters set in some of India’s most beautiful nature
            destinations. We create journeys and experiences that stay with you
            long after the safari ends.
          </p>
        </div>
      </div>

      {/* Dark footer content */}
      <div className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">

          {/* Main Footer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

            {/* Column 1: Quick Links */}
            <div>
              <h4 className="text-white/80 font-medium text-sm tracking-widest uppercase mb-5">
                Our Others properties
              </h4>

              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-rust-300 text-sm font-light transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Information / Reservation */}
            <div className="space-y-8">

              {/* Tour Operators */}
              <div>
                <h4 className="text-white/80 font-medium text-sm tracking-widest uppercase mb-5">
                  Information / Reservation:
                </h4>

                <div className="space-y-2 text-white/50 text-sm font-light">
                  <h5 className="text-white/80 font-medium">
                    Tour Operators/B2B Partners
                  </h5>

                  <p>Ph: +91-9810383711</p>

                  <p className="break-words">
                    Email:{" "}
                    <a
                      href="mailto:reservation@pugdundeesafaris.com"
                      className="hover:text-rust-300 transition-colors"
                    >
                      reservation@pugdundeesafaris.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Direct Guests */}
              <div>
                <div className="space-y-2 text-white/50 text-sm font-light">
                  <h5 className="text-white/80 font-medium">
                    Direct Guests
                  </h5>

                  <p>Ph: +91-9810253436</p>

                  <p className="break-words">
                    Email:{" "}
                    <a
                      href="mailto:enquiry@pugdundeesafaris.com"
                      className="hover:text-rust-300 transition-colors"
                    >
                      enquiry@pugdundeesafaris.com
                    </a>
                  </p>
                </div>
              </div>

            </div>

            {/* Column 3: Useful Links */}
            <div>
              <h4 className="text-white/80 font-medium text-sm tracking-widest uppercase mb-5">
                Wish to know more
              </h4>

              <ul className="space-y-3">
                {usefulLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 hover:text-rust-300 text-sm font-light transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Logo and Social Icons */}
            <div>
              <div className="flex items-center mb-4">
                <img
                  src="/images/logo-redpanda.webp"
                  alt="Red Panda Outpost"
                  className="w-full max-w-[260px] h-auto object-contain invert"
                />
              </div>

              <div className="flex items-center gap-3 mb-3 flex-wrap">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-rust-500 text-white flex items-center justify-center hover:bg-rust-400 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>

              <p className="text-white/50 text-sm font-light">
                © Red Panda Outpost {currentYear}
              </p>
            </div>

          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-white/40 text-xs font-light">
              © {currentYear} Red Panda Outpost. All rights reserved.
            </p>

            <p className="text-white/40 text-xs font-light tracking-wide">
              Save Red Panda · Save Himalayas · Save Water
            </p>

          </div>

        </div>
      </div>

      {/* Floating Contact Icons */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-3">

        {/* Call Icon */}
        <a
          href="tel:+919911437711"
          aria-label="Call us"
          className="flex items-center justify-center w-12 h-12 bg-rust-500 text-white rounded-l-lg shadow-lg hover:bg-rust-600 transition-all duration-300"
        >
          <Phone size={24} />
        </a>

        {/* WhatsApp Icon */}
        <a
          href="https://api.whatsapp.com/send?phone=919310402084&text=Hello%2C%20I%20saw%20your%20Red%20Panda%20Outpost%20website.%20Can%20I%20request%20a%20quote%20or%20a%20callback%3F"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex items-center justify-center w-12 h-12 bg-[#25D366] text-white rounded-l-lg shadow-lg hover:bg-[#1DA851] transition-all duration-300"
        >
          <FaWhatsapp size={30} />
        </a>

      </div>
    </footer>
  );
}