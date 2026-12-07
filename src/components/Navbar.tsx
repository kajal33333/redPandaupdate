
// import { useEffect, useState } from "react";
// import { Menu, X } from "lucide-react";
// import SafariEnquiryPopup from "./popup";




// const navLinks = [
//    label: 'Accommodation', href: '/accommodation-at-red-panda' },
//   { label: 'Singalila National Park', href: '/singalila-national-park' },
//  { label: 'Red Panda Expedition', href: '/red-panda-expedition' },
//   // { label: 'Red Panda Expedition', href: '#tours' },
//   { label: 'Contact Us', href: '/contact-us' },
// ];

// export default function Navbar() {
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [showPopup, setShowPopup] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow =
//       mobileOpen || showPopup ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [mobileOpen, showPopup]);

//   const handleNavClick = (href: string) => {
//     setMobileOpen(false);

//     if (href.startsWith("/")) {
//       window.location.href = href;
//       return;
//     }

//     const el = document.querySelector(href);

//     if (el) {
//       el.scrollIntoView({
//         behavior: "smooth",
//         block: "start",
//       });
//     }
//   };

//   const openBookingPopup = () => {
//     setMobileOpen(false);
//     setShowPopup(true);
//   };

//   return (
//     <>
//       <header className="fixed left-0 right-0 top-0 z-50 w-full bg-[#292923] py-3 shadow-lg shadow-black/20 backdrop-blur-md">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">

//           {/* Logo */}
//           <a
//             href="#home"
//             onClick={(e) => {
//               e.preventDefault();
//               handleNavClick("#home");
//             }}
//             className="flex shrink-0 items-center"
//           >
//             <img
//               src="/images/logo-redpanda.webp"
//               alt="Red Panda Outpost"
//               className="h-auto w-[180px] object-contain invert sm:w-[230px] lg:w-[260px] xl:w-[280px]"
//             />
//           </a>

//           {/* Desktop Navigation */}
//           <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
//             {navLinks.map((link, index) => (
//               <li key={`${link.label}-${index}`}>
//                 <a
//                   href={link.href}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     handleNavClick(link.href);
//                   }}
//                   className="group relative whitespace-nowrap text-sm font-medium text-white/90 transition-colors duration-300 hover:text-[#d99a72]"
//                 >
//                   {link.label}
//                   <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c75c2a] transition-all duration-300 group-hover:w-full" />
//                 </a>
//               </li>
//             ))}
//           </ul>

//           {/* Desktop Book Button */}
//           <button
//             type="button"
//             onClick={openBookingPopup}
//             className="hidden whitespace-nowrap rounded-sm bg-[#c75c2a] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#a84920] lg:inline-flex xl:px-6"
//           >
//             Book Your Stay
//           </button>

//           {/* Mobile Toggle */}
//           <button
//             type="button"
//             className="flex items-center justify-center rounded-md p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
//             onClick={() => setMobileOpen((prev) => !prev)}
//             aria-label={mobileOpen ? "Close menu" : "Open menu"}
//             aria-expanded={mobileOpen}
//             aria-controls="mobile-navigation"
//           >
//             {mobileOpen ? <X size={26} /> : <Menu size={26} />}
//           </button>
//         </nav>
//       </header>

//       {/* Mobile Navigation */}
//       <div
//         id="mobile-navigation"
//         className={`fixed inset-0 z-40 transition-all duration-300 lg:hidden ${
//           mobileOpen
//             ? "visible opacity-100"
//             : "pointer-events-none invisible opacity-0"
//         }`}
//       >
//         <div
//           className="absolute inset-0 bg-[#292923]"
//           onClick={() => setMobileOpen(false)}
//           aria-hidden="true"
//         />

//         <nav className="relative flex h-full w-full flex-col items-center justify-start gap-6 overflow-y-auto px-6 pb-8 pt-28">
//           {navLinks.map((link, index) => (
//             <a
//               key={`${link.label}-${index}`}
//               href={link.href}
//               onClick={(e) => {
//                 e.preventDefault();
//                 handleNavClick(link.href);
//               }}
//               className="text-center font-serif text-xl text-white/90 transition-colors hover:text-[#d99a72] sm:text-2xl"
//             >
//               {link.label}
//             </a>
//           ))}

//           {/* Mobile Book Button */}
//           <button
//             type="button"
//             onClick={openBookingPopup}
//             className="mt-3 inline-flex items-center justify-center rounded-sm bg-[#c75c2a] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#a84920]"
//           >
//             Book Your Stay
//           </button>
//         </nav>
//       </div>

//       {/* Booking Popup */}
//       {showPopup && (
//         <SafariEnquiryPopup
//           onClose={() => setShowPopup(false)}
//         />
//       )}
//     </>
//   );
// }



import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import SafariEnquiryPopup from "./popup";


const navLinks = [
  { label: "Accommodation", href: "/accommodation-at-red-panda" },
  { label: "Singalila National Park", href: "/singalila-national-park" },
  { label: "Red Panda Expedition", href: "/red-panda-expedition" },
  
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    document.body.style.overflow =
      mobileOpen || showPopup ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, showPopup]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    if (href.startsWith("/")) {
      window.location.href = href;
      return;
    }

    const el = document.querySelector(href);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const openBookingPopup = () => {
    setMobileOpen(false);
    setShowPopup(true);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 w-full bg-[#292923] py-3 shadow-lg shadow-black/20 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex shrink-0 items-center"
          >
            <img
              src="/images/logo-redpanda.webp"
              alt="Red Panda Outpost"
              className="h-auto w-[180px] object-contain invert sm:w-[230px] lg:w-[260px] xl:w-[280px]"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navLinks.map((link, index) => (
              <li key={`${link.label}-${index}`}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="group relative whitespace-nowrap text-sm font-medium text-white/90 transition-colors duration-300 hover:text-[#d99a72]"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#c75c2a] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Book Button */}
          <button
            type="button"
            onClick={openBookingPopup}
            className="hidden whitespace-nowrap rounded-sm bg-[#c75c2a] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#a84920] lg:inline-flex xl:px-6"
          >
            Book Your Stay
          </button>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="flex items-center justify-center rounded-md p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-40 transition-all duration-300 lg:hidden ${
          mobileOpen
            ? "visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-[#292923]"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        <nav className="relative flex h-full w-full flex-col items-center justify-start gap-6 overflow-y-auto px-6 pb-8 pt-28">
          {navLinks.map((link, index) => (
            <a
              key={`${link.label}-${index}`}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-center font-serif text-xl text-white/90 transition-colors hover:text-[#d99a72] sm:text-2xl"
            >
              {link.label}
            </a>
          ))}

          {/* Mobile Book Button */}
          <button
            type="button"
            onClick={openBookingPopup}
            className="mt-3 inline-flex items-center justify-center rounded-sm bg-[#c75c2a] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#a84920]"
          >
            Book Your Stay
          </button>
        </nav>
      </div>

      {/* Booking Popup */}
      {showPopup && (
        <SafariEnquiryPopup
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
}