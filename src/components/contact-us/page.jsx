
// import React, { useState } from "react";
// import { MapPin, Mail, Phone, ArrowUpRight, Check } from "lucide-react";

// const HERO_IMG = "/images/contact-us-banner.webp";

// export default function ContactPage() {
//   const [sent, setSent] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSent(true);
//     setTimeout(() => setSent(false), 4000);
//   };

//   return (
//     <main className="bg-white text-[#18181b]">

//       {/* Hero Section */}
//       <section
//         className="relative h-[540px] w-full bg-[#111] bg-cover bg-center bg-fixed bg-no-repeat sm:h-[640px] lg:h-[750px]"
//         style={{ backgroundImage: `url(${HERO_IMG})` }}
//       >
//         <div />

//         <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end gap-6 px-6 pb-14 md:flex-row md:items-end md:justify-between md:px-10 md:pb-20">
          

          
//         </div>
//       </section>

//       {/* Main Contact Section */}
//       <section className="relative z-10 bg-white px-6 py-16 md:px-10 md:py-24">
//         <div className="mx-auto max-w-6xl">

//           <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">

//             {/* Left: Contact Form */}
//             <div className="lg:col-span-7">

//               <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rust-500">
//                 We'd Love to Hear From You
//               </span>

//               <h2 className="mt-2 font-serif text-3xl font-semibold text-[#18181b] sm:text-4xl">
//                 Book Your Stay
//               </h2>

//               <p className="mt-2.5 text-sm text-neutral-500">
//                 Get in touch with us for your stay and enquiries.
//               </p>

//               <form onSubmit={handleSubmit} className="mt-8 space-y-5">

//                 <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//                   <div>
//                     <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
//                       Name
//                     </label>

//                     <input
//                       type="text"
//                       placeholder="Enter your name"
//                       required
//                       className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
//                       Mobile
//                     </label>

//                     <input
//                       type="tel"
//                       placeholder="Enter your mobile number"
//                       required
//                       className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
//                     />
//                   </div>

//                 </div>

//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
//                     Email
//                   </label>

//                   <input
//                     type="email"
//                     placeholder="Enter your email"
//                     required
//                     className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
//                   />
//                 </div>

//                 <div>
//                   <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
//                     Enquire
//                   </label>

//                   <textarea
//                     rows="4"
//                     placeholder="Write your enquiry here..."
//                     required
//                     className="w-full resize-none border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
//                   />
//                 </div>

//                 <div className="pt-3">
//                   <button
//                     type="submit"
//                     className="inline-flex items-center gap-2.5 rounded-full bg-rust-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-rust-600"
//                   >
//                     {sent ? (
//                       <>
//                         <Check size={16} />
//                         Submitted
//                       </>
//                     ) : (
//                       <>
//                         Submit
//                         <ArrowUpRight size={16} />
//                       </>
//                     )}
//                   </button>
//                 </div>

//               </form>
//             </div>

//             {/* Right: Contact Information */}
//             <div className="flex flex-col justify-between rounded-2xl bg-[#f7f7f5] p-7 sm:p-9 lg:col-span-5">

//               <div className="space-y-8">

//                 {/* Address */}
//                 <div>
//                   <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
//                     <MapPin size={15} />
//                     <span>Contact</span>
//                   </div>

//                   <p className="text-sm leading-6 text-neutral-700">
//                     <strong className="block font-semibold text-neutral-900">
//                       PUGDUNDEE SAFARIS - INDIA
//                     </strong>

//                     Unit - 404, The Address, Baani, 1 Golf Course Road,
//                     Adjoining Double Tree Hilton, Gurgaon, Haryana - 122011
//                   </p>
//                 </div>

//                 <div className="h-px bg-neutral-200" />

//                 {/* Email */}
//                 <div>
//                   <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
//                     <Mail size={15} />
//                     <span>Email Address</span>
//                   </div>

//                   <ul className="space-y-1.5 text-sm text-neutral-700">
//                     <li>
//                       <a
//                         href="mailto:enquiry@pugdundeesafaris.com"
//                         className="transition hover:text-rust-600"
//                       >
//                         enquiry@pugdundeesafaris.com
//                       </a>
//                     </li>

//                     <li>
//                       <a
//                         href="mailto:sales@pugdundeesafaris.com"
//                         className="transition hover:text-rust-600"
//                       >
//                         sales@pugdundeesafaris.com
//                       </a>
//                     </li>
//                   </ul>
//                 </div>

//                 <div className="h-px bg-neutral-200" />

//                 {/* Phone */}
//                 <div>
//                   <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
//                     <Phone size={15} />
//                     <span>Call Us</span>
//                   </div>

//                   <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-700">
//                     <a
//                       href="tel:+919810253436"
//                       className="transition hover:text-rust-600"
//                     >
//                       +91-9810253436
//                     </a>

//                     <a
//                       href="tel:+919810383711"
//                       className="transition hover:text-rust-600"
//                     >
//                       +91-9810383711
//                     </a>
//                   </div>
//                 </div>

//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }



import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { MapPin, Mail, Phone, ArrowUpRight, Check } from "lucide-react";

const HERO_IMG = "/images/contact-us-banner.webp";

const SITE_URL = "https://www.redpandaoutpost.com";
const PAGE_URL = `${SITE_URL}/contact-us`;
const PAGE_TITLE = "Contact Red Panda Outpost | Book Your Expedition";
const PAGE_DESC =
  "Get in touch with Red Panda Outpost to book your Red Panda Expedition in Singalila.";
const PAGE_KEYWORDS =
  "Red Panda Outpost, Contact Us for Bespoke Red Panda Tours & Stays";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main className="bg-white text-[#18181b]">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} />
        <meta name="keywords" content={PAGE_KEYWORDS} />
        <link rel="canonical" href={PAGE_URL} />

        <meta property="og:type" content="website" />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESC} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={`${SITE_URL}${HERO_IMG}`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESC} />
        <meta name="twitter:image" content={`${SITE_URL}${HERO_IMG}`} />
      </Helmet>

      {/* Hero Section */}
      <section
        className="relative h-[540px] w-full bg-[#111] bg-cover bg-center bg-fixed bg-no-repeat sm:h-[640px] lg:h-[750px]"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <div />

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end gap-6 px-6 pb-14 md:flex-row md:items-end md:justify-between md:px-10 md:pb-20" />
      </section>

      {/* Main Contact Section */}
      <section className="relative z-10 bg-white px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left: Contact Form */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rust-500">
                We&apos;d Love to Hear From You
              </span>

              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#18181b] sm:text-4xl">
                Book Your Stay
              </h2>

              <p className="mt-2.5 text-sm text-neutral-500">
                Get in touch with us for your stay and enquiries.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
                      Name
                    </label>

                    <input
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
                      Mobile
                    </label>

                    <input
                      type="tel"
                      placeholder="Enter your mobile number"
                      required
                      className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
                    Email
                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-600">
                    Enquire
                  </label>

                  <textarea
                    rows="4"
                    placeholder="Write your enquiry here..."
                    required
                    className="w-full resize-none border-b border-neutral-300 bg-transparent py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-rust-500"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-rust-500 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-rust-600"
                  >
                    {sent ? (
                      <>
                        <Check size={16} />
                        Submitted
                      </>
                    ) : (
                      <>
                        Submit
                        <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Right: Contact Information */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#f7f7f5] p-7 sm:p-9 lg:col-span-5">
              <div className="space-y-8">
                {/* Address */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
                    <MapPin size={15} />
                    <span>Contact</span>
                  </div>

                  <p className="text-sm leading-6 text-neutral-700">
                    <strong className="block font-semibold text-neutral-900">
                      PUGDUNDEE SAFARIS - INDIA
                    </strong>
                    Unit - 404, The Address, Baani, 1 Golf Course Road,
                    Adjoining Double Tree Hilton, Gurgaon, Haryana - 122011
                  </p>
                </div>

                <div className="h-px bg-neutral-200" />

                {/* Email */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
                    <Mail size={15} />
                    <span>Email Address</span>
                  </div>

                  <ul className="space-y-1.5 text-sm text-neutral-700">
                    <li>
                      <a
                        href="mailto:enquiry@pugdundeesafaris.com"
                        className="transition hover:text-rust-600"
                      >
                        enquiry@pugdundeesafaris.com
                      </a>
                    </li>

                    <li>
                      <a
                        href="mailto:sales@pugdundeesafaris.com"
                        className="transition hover:text-rust-600"
                      >
                        sales@pugdundeesafaris.com
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="h-px bg-neutral-200" />

                {/* Phone */}
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-rust-500">
                    <Phone size={15} />
                    <span>Call Us</span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-700">
                    <a
                      href="tel:+919810253436"
                      className="transition hover:text-rust-600"
                    >
                      +91-9810253436
                    </a>

                    <a
                      href="tel:+919810383711"
                      className="transition hover:text-rust-600"
                    >
                      +91-9810383711
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}