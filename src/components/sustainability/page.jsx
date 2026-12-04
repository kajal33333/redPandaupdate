



// import React from "react";
// import { ArrowDown, Leaf, Heart, Mountain } from "lucide-react";

// const HERO_IMG = "/images/panda-on-the-tree.webp";
// const COMMUNITY_IMG = "/images/sustainability-face.webp";

// export default function SustainabilityPage() {
//   return (
//     <main className="min-h-screen bg-[#faf9f6] text-[#252925]">

//       {/* Hero Section */}
//       <section
//         aria-label="Red Panda Outpost in Singalila"
//         style={{ backgroundImage: `url(${HERO_IMG})` }}
//         className="relative flex min-h-[520px] w-full items-end overflow-hidden bg-cover bg-center bg-fixed bg-no-repeat sm:min-h-[620px] lg:min-h-[760px]"
//       >
//         <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/65" />

      
//       </section>

//       {/* Introduction Section */}
//       <section className="relative overflow-hidden bg-white py-20 md:py-28">
//         <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
//           <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">

//             <div className="lg:col-span-7">
//               <div className="mb-6 flex items-center gap-3">
//                 <span className="h-px w-10 bg-[#B76545]" />
//                 <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76545]">
//                   Travel With Purpose
//                 </span>
//               </div>

//               <h2 className="max-w-2xl font-serif text-3xl font-medium leading-snug text-[#252925] sm:text-4xl md:text-5xl">
//               Sustainability & Community Tourism at Red Panda Outpost
                
//               </h2>
//             </div>

//             <div className="lg:col-span-5">
//               <div className="border-l-2 border-[#B76545] pl-6">
//                 <p className="text-base leading-8 text-[#60645f] md:text-lg">
//                   Beyond offering a retreat for travelers,{" "}
//                   <strong className=" text-rust-500">
//                     Red Panda Outpost
//                   </strong>{" "}
//                   is committed to fostering a unique{" "}
//                   <strong className=" text-rust-500">
//                     ecotourism model
//                   </strong>{" "}
//                   that benefits both the land and the local community.
//                 </p>
//               </div>
//             </div>

//           </div>

//           {/* Values */}
//           <div className="mt-16 grid grid-cols-1 gap-5 border-t border-stone-200 pt-10 sm:grid-cols-3">

//             <div className="flex items-center gap-4">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
//                 <Leaf size={22} />
//               </div>
//               <div>
//                 <h3 className="font-serif text-lg font-semibold">Ecotourism</h3>
//                 <p className="mt-1 text-sm text-stone-500">Respecting the natural world</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
//                 <Heart size={22} />
//               </div>
//               <div>
//                 <h3 className="font-serif text-lg font-semibold">Community</h3>
//                 <p className="mt-1 text-sm text-stone-500">Supporting local families</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-4">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
//                 <Mountain size={22} />
//               </div>
//               <div>
//                 <h3 className="font-serif text-lg font-semibold">Conservation</h3>
//                 <p className="mt-1 text-sm text-stone-500">Protecting mountain ecosystems</p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* Community Section */}
     


// <section id="our-community" className="overflow-hidden py-16 md:py-20">
//   <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">

//     <div className="mb-10 max-w-2xl">
//       <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76545]">
//         Community First
//       </span>

//       <h2 className="mt-3 font-serif text-3xl font-medium leading-snug sm:text-4xl md:text-5xl">
//         15 Families at the Heart of{" "}
//         <span className="italic text-[#B76545]">Jaubari</span>
//       </h2>
//     </div>

//     <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">

//       {/* Community Image */}
//       <div className="relative lg:col-span-6">
//         <div className="absolute -bottom-3 -left-3 h-full w-full border-b-2 border-l-2 border-[#B76545] sm:-bottom-4 sm:-left-4" />

//         <div className="relative overflow-hidden rounded-sm bg-stone-200">
//           <img
//             src={COMMUNITY_IMG}
//             alt="Local community at Jaubari"
//             loading="lazy"
//             className=" w-full object-cover object-center transition-transform duration-700 hover:scale-105 rounded-md"
//           />
//         </div>

//         <div className="absolute -right-2 top-5 bg-white px-5 py-3 shadow-lg sm:-right-4 sm:px-6">
//           <p className="font-serif text-3xl font-semibold text-[#B76545]">
//             15
//           </p>
//           <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600">
//             Local Families
//           </p>
//         </div>
//       </div>

//       {/* Community Content */}
//       <div className="flex flex-col justify-center space-y-5 lg:col-span-6">

//         <div>
//           <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B76545]">
//             Growing Together
//           </span>

//           <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#252925] sm:text-3xl">
//             Empowering the People Who Call This Place Home
//           </h3>
//         </div>

//         <div className="space-y-3 text-[13px] leading-[1.7] text-[#60645f] sm:text-sm">

//           <p>
//             Jaubari is home to just <strong className="text-rust-500"> 15 families,</strong> and we aim to involve all of
//             them in some way or the other to create a positive impact. Choosing
//             to stay with us helps provide<strong className="text-rust-500"> meaningful employment</strong> to the locals,
//             who work with us in various capacities. Despite our remote location,
//             every guest at Red Panda Outpost is made to feel at home in this
//             quaint little village.
//           </p>

//           <p>
//             By integrating the villagers’ knowledge and skills and training
//             them further, we aim to create a self-sustaining model that not only
//             supports the inhabitants of this mountain village, but also enhances
//             the visitor experience and strengthens the region’s conservation
//             efforts.
//           </p>

//           <p>
//             We believe that the locals residing in and around these forests are
//             the torch bearers for their preservation and protection; without
//             their support and integration, no species conservation is possible.
//             But through our combined efforts, we strive to make Jaubari village
//             a role model for eco-tourism. Every stay at the outpost directly
//             contributes to the protection of the red panda and its fragile
//             habitat, ensuring that this landscape will remain a thriving
//             sanctuary for generations to come.
//           </p>

//           <p>
//             Conservation is at the heart of our mission: whether it's helping
//             protect the elusive red panda or safeguarding the forests and
//             wildlife that make this region so special. As part of our ethos, we
//             also practice responsible tourism, including <strong className="text-rust-500">trict no-use of tape
//             lures during birdwatching</strong> - a method that can cause undue stress to
//             birds and disrupt their natural behavior. Instead, we encourage
//             quiet observation and patience, allowing guests to experience the
//             magic of the wild in its most authentic form.
//           </p>

//         </div>
//       </div>

//     </div>
//   </div>
// </section>


//     </main>
//   );
// }


import React from "react";
import { Helmet } from "react-helmet-async";
import { Leaf, Heart, Mountain } from "lucide-react";

const HERO_IMG = "/images/panda-on-the-tree.webp";
const COMMUNITY_IMG = "/images/sustainability-face.webp";

const SITE_URL = "https://www.redpandaoutpost.com";
const PAGE_URL = `${SITE_URL}/sustainability`;
const PAGE_TITLE = "Sustainability & Ecotourism at Red Panda Outpost";
const PAGE_DESC =
  "Red Panda Outpost is a sustainability travel initiative supporting up to 15 local families in an extremely remote area.";
const PAGE_KEYWORDS = "Red Panda Outpost";

export default function SustainabilityPage() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#252925]">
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
        aria-label="Red Panda Outpost in Singalila"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
        className="relative flex min-h-[520px] w-full items-end overflow-hidden bg-cover bg-center bg-fixed bg-no-repeat sm:min-h-[620px] lg:min-h-[760px]"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/65" />
      </section>

      {/* Introduction Section */}
      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#B76545]" />
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76545]">
                  Travel With Purpose
                </span>
              </div>

              <h2 className="max-w-2xl font-serif text-3xl font-medium leading-snug text-[#252925] sm:text-4xl md:text-5xl">
                Sustainability & Community Tourism at Red Panda Outpost
              </h2>
            </div>

            <div className="lg:col-span-5">
              <div className="border-l-2 border-[#B76545] pl-6">
                <p className="text-base leading-8 text-[#60645f] md:text-lg">
                  Beyond offering a retreat for travelers,{" "}
                  <strong className="text-rust-500">Red Panda Outpost</strong>{" "}
                  is committed to fostering a unique{" "}
                  <strong className="text-rust-500">ecotourism model</strong>{" "}
                  that benefits both the land and the local community.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mt-16 grid grid-cols-1 gap-5 border-t border-stone-200 pt-10 sm:grid-cols-3">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
                <Leaf size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">Ecotourism</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Respecting the natural world
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
                <Heart size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">Community</h3>
                <p className="mt-1 text-sm text-stone-500">
                  Supporting local families
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f8eeee] text-[#B76545]">
                <Mountain size={22} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold">
                  Conservation
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  Protecting mountain ecosystems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section id="our-community" className="overflow-hidden py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#B76545]">
              Community First
            </span>

            <h2 className="mt-3 font-serif text-3xl font-medium leading-snug sm:text-4xl md:text-5xl">
              15 Families at the Heart of{" "}
              <span className="italic text-[#B76545]">Jaubari</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Community Image */}
            <div className="relative lg:col-span-6">
              <div className="absolute -bottom-3 -left-3 h-full w-full border-b-2 border-l-2 border-[#B76545] sm:-bottom-4 sm:-left-4" />

              <div className="relative overflow-hidden rounded-sm bg-stone-200">
                <img
                  src={COMMUNITY_IMG}
                  alt="Local community at Jaubari"
                  loading="lazy"
                  className="w-full rounded-md object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute -right-2 top-5 bg-white px-5 py-3 shadow-lg sm:-right-4 sm:px-6">
                <p className="font-serif text-3xl font-semibold text-[#B76545]">
                  15
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600">
                  Local Families
                </p>
              </div>
            </div>

            {/* Community Content */}
            <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B76545]">
                  Growing Together
                </span>

                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-[#252925] sm:text-3xl">
                  Empowering the People Who Call This Place Home
                </h3>
              </div>

              <div className="space-y-3 text-[13px] leading-[1.7] text-[#60645f] sm:text-sm">
                <p>
                  Jaubari is home to just{" "}
                  <strong className="text-rust-500">15 families,</strong> and we
                  aim to involve all of them in some way or the other to create
                  a positive impact. Choosing to stay with us helps provide
                  <strong className="text-rust-500">
                    {" "}
                    meaningful employment
                  </strong>{" "}
                  to the locals, who work with us in various capacities. Despite
                  our remote location, every guest at Red Panda Outpost is made
                  to feel at home in this quaint little village.
                </p>

                <p>
                  By integrating the villagers’ knowledge and skills and
                  training them further, we aim to create a self-sustaining model
                  that not only supports the inhabitants of this mountain
                  village, but also enhances the visitor experience and
                  strengthens the region’s conservation efforts.
                </p>

                <p>
                  We believe that the locals residing in and around these forests
                  are the torch bearers for their preservation and protection;
                  without their support and integration, no species conservation
                  is possible. But through our combined efforts, we strive to
                  make Jaubari village a role model for eco-tourism. Every stay
                  at the outpost directly contributes to the protection of the
                  red panda and its fragile habitat, ensuring that this landscape
                  will remain a thriving sanctuary for generations to come.
                </p>

                <p>
                  Conservation is at the heart of our mission: whether it&apos;s
                  helping protect the elusive red panda or safeguarding the
                  forests and wildlife that make this region so special. As part
                  of our ethos, we also practice responsible tourism, including{" "}
                  <strong className="text-rust-500">
                    strict no-use of tape lures during birdwatching
                  </strong>{" "}
                  - a method that can cause undue stress to birds and disrupt
                  their natural behavior. Instead, we encourage quiet observation
                  and patience, allowing guests to experience the magic of the
                  wild in its most authentic form.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}