
// import React from "react";
// import {
//   BedDouble,
//   Flame,
//   Droplets,
//   Zap,
//   UtensilsCrossed,
//   Leaf,
//   Mountain,
//   ArrowRight,
// } from "lucide-react";

// const HERO_IMG = "/images/red-panda-outpost-singalila.webp";

// const rooms = [
//   {
//     img: "/images/resort-bedroom.webp",
//     alt: "Twin bedroom at Red Panda Outpost",
//     title: "Thoughtful Comfort",
//     desc: "Warm, welcoming rooms designed for a peaceful mountain stay.",
//   },
//   {
//     img: "/images/living-room-fireplace.webp",
//     alt: "Living room with bukhari fireplace",
//     title: "The Fireside Lounge",
//     desc: "Gather around the traditional bukhari and enjoy relaxed evenings.",
//   },
//   {
//     img: "/images/bedroom-interior.webp",
//     alt: "Double bedroom at Red Panda Outpost",
//     title: "A Cozy Retreat",
//     desc: "Simple wooden interiors with the comfort of a home away from home.",
//   },
// ];

// const foodImages = [
//   {
//     img: "/images/red-panda-food5.webp",
//     alt: "Traditional local dish served in a brass bowl",
//     title: "Local Flavours",
//   },
//   {
//     img: "/images/red-panda-food2.webp",
//     alt: "Nepali thali with rice, curries and sides",
//     title: "Nepali Thali",
//   },
//   {
//     img: "/images/foody.webp",
//     alt: "Nepali meal with local vegetables and fruits",
//     title: "Fresh & Seasonal",
//   },
// ];

// const facilities = [
//   {
//     icon: BedDouble,
//     title: "Six Thoughtful Rooms",
//     desc: "Intimate accommodation with attached bathrooms.",
//   },
//   {
//     icon: Flame,
//     title: "Warm Bukhari",
//     desc: "Traditional fireside evenings in an old wooden house.",
//   },
//   {
//     icon: Droplets,
//     title: "Hot Water",
//     desc: "Everyday comforts for a restful mountain stay.",
//   },
//   {
//     icon: Zap,
//     title: "Reliable Electricity",
//     desc: "Essential facilities in a remote mountain setting.",
//   },
// ];

// function SectionHeading({ eyebrow, children, light = false }) {
//   return (
//     <div className="mb-7">
//       {eyebrow && (
//         <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-rust-500">
//           {eyebrow}
//         </p>
//       )}

//       <h2
//         className={`border-l-4 border-rust-500 pl-4 font-serif text-3xl font-bold leading-tight md:text-4xl ${
//           light ? "text-white" : "text-[#242424]"
//         }`}
//       >
//         {children}
//       </h2>
//     </div>
//   );
// }

// function ImageCard({ item }) {
//   return (
//     <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
//       <div className="h-[230px] overflow-hidden sm:h-[250px] md:h-[270px]">
//         <img
//           src={item.img}
//           alt={item.alt}
//           loading="lazy"
//           className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
//         />
//       </div>

//       <div className="border-b-2 border-transparent p-5 transition-colors duration-300 group-hover:border-rust-500">
//         <h3 className="mb-2 font-serif text-xl font-bold text-[#262626]">
//           {item.title}
//         </h3>

//         {item.desc && (
//           <p className="text-sm leading-6 text-gray-600">{item.desc}</p>
//         )}
//       </div>
//     </article>
//   );
// }

// export default function AccommodationPage() {
//   return (
//     <div className="bg-white">

//       {/* Hero */}
//       <section
//         className="relative h-[600px] w-full overflow-hidden bg-cover bg-fixed bg-center sm:h-[700px] lg:h-[850px]"
//         style={{ backgroundImage: `url(${HERO_IMG})` }}
//       >
//         <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
//       </section>

//       {/* Introduction */}
//       <section className="px-5 py-16 md:px-8 md:py-24">
//         <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
//           <div>
//             <SectionHeading eyebrow="Welcome to our homestay">
//               Homestay Accommodation at Red Panda Outpost in Singalila
//             </SectionHeading>

//             <p className="text-base leading-8 text-gray-600">
//               With just Six thoughtfully designed rooms, each with an attached
//               bathroom, Red Panda Outpost remains true to its origins—modest
//               yet inviting, intimate yet unpretentious.
//             </p>
//           </div>

//           <div className="border-l border-gray-200 pl-6 lg:pl-10">
//             <p className="text-base leading-8 text-gray-600">
//               The heart of this space is the old wooden house, where guests
//               gather every evening around a bukhari-fire over wholesome,
//               home-cooked meals, sharing stories while sipping on local millet
//               liquor - tongba, as the wind carries echoes of distant trails.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Rooms */}
//       <section className="bg-[#f6f5f1] px-5 py-16 md:px-8 md:py-24">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <div>
//               <SectionHeading eyebrow="Stay with us">
//                 Spaces Made for Slow Living
//               </SectionHeading>

//               <p className="max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
//                 Discover the warmth of wooden interiors, cozy rooms and
//                 welcoming spaces designed around the simplicity of mountain
//                 life.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//             {rooms.map((room) => (
//               <ImageCard key={room.img} item={room} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Comfort and Facilities */}
//       <section className="px-5 py-16 md:px-8 md:py-24">
//         <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
//           <div>
//             <SectionHeading eyebrow="Comfort meets simplicity">
//               Everything You Need to Feel at Home
//             </SectionHeading>

//             <p className="mb-8 text-base leading-8 text-gray-600">
//               Here, comfort meets simplicity. Reliable electricity, heating,
//               and hot water ensure a restful stay, while the ever-changing
//               landscapes beyond your window invite quiet contemplation. Wake
//               to the call of the thrushes, set out on mist-laden trails, and
//               return to the warmth of a space that feels like home.
//             </p>

//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//               {facilities.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <div key={item.title} className="flex gap-4">
//                     <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-rust-50 text-rust-500">
//                       <Icon size={21} />
//                     </div>

//                     <div>
//                       <h3 className="mb-1 font-serif text-lg font-bold text-[#242424]">
//                         {item.title}
//                       </h3>

//                       <p className="text-sm leading-6 text-gray-500">
//                         {item.desc}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="h-[380px] overflow-hidden md:h-[520px]">
//             <img
//               src="/images/living-room-fireplace.webp"
//               alt="Traditional bukhari fireplace at Red Panda Outpost"
//               loading="lazy"
//               className="h-full w-full object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Food */}
//       <section className="bg-[#f6f5f1] px-5 py-16 md:px-8 md:py-24">
//         <div className="mx-auto max-w-7xl">
//           <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
//             <div>
//               <SectionHeading eyebrow="A taste of the mountains">
//                 Food at Red Panda Outpost
//               </SectionHeading>
//             </div>

//             <p className="text-sm leading-7 text-gray-600 md:text-base">
//               We believe food is a way to experience the culture of a place. In
//               line with our vision at Pugdundee Safaris, there is a strong
//               focus on fresh, seasonal produce and local ingredients.
//             </p>
//           </div>

//           <div className="my-10 grid grid-cols-1 gap-6 md:grid-cols-3">
//             {foodImages.map((item) => (
//               <ImageCard key={item.img} item={item} />
//             ))}
//           </div>

//           <div className="grid gap-8 border-t border-gray-300 pt-8 md:grid-cols-2">
//             <div>
//               <div className="mb-3 flex items-center gap-3">
//                 <UtensilsCrossed className="text-rust-500" size={22} />

//                 <h3 className="font-serif text-xl font-bold text-[#242424]">
//                   Fresh, Local & Wholesome
//                 </h3>
//               </div>

//               <p className="text-sm leading-7 text-gray-600">
//                 Breakfast includes a spread of healthy options, along with a
//                 selection of fresh fruit, freshly brewed orthodox tea and moka
//                 pot coffee. For lunch each day, a comforting Nepali thali is
//                 served, incorporating regional flavours and recipes inspired
//                 by tea gardens and plantations that dot the neighbouring
//                 areas and the mountain town of Darjeeling. Dinner includes a
//                 spread of regional favourites, Indian and global options.
//                 Guests can sit down to a sumptuous meal that includes
//                 appetizers, soup and an optional main.
//               </p>
//             </div>

//             <div>
//               <div className="mb-3 flex items-center gap-3">
//                 <Leaf className="text-rust-500" size={22} />

//                 <h3 className="font-serif text-xl font-bold text-[#242424]">
//                   Responsible Dining
//                 </h3>
//               </div>

//               <p className="text-sm leading-7 text-gray-600">
//                 We have eliminated use of all single use plastic, tetra packs,
//                 and ready-to-eat foods, in line with our ethos of sustainability
//                 and our commitment to preserving the natural beauty of this
//                 fragile ecosystem.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Closing Section */}
//       <section className="relative overflow-hidden bg-[#222629] px-5 py-20 text-white md:px-8 md:py-28">
//         <div className="absolute -right-20 -top-24 opacity-[0.06]">
//           <Mountain size={350} strokeWidth={0.6} />
//         </div>

//         <div className="relative mx-auto max-w-4xl text-center">
//           <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-rust-500">
//             Discover Singalila
//           </p>

//           <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
//             More Than Just a Place to Stay
//           </h2>

//           <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/75 md:text-base">
//             At Red Panda Outpost, we welcome those who seek more than just a
//             place to stay - those who long for the silence of the mountains,
//             the camaraderie of the trail, and the rare privilege of walking
//             among these rare, endangered creatures. Whether you come seeking
//             the red panda or hope to discover the abundance of endemic flora
//             and fauna unique to this region, our outpost offers you a
//             front-row seat to the magic of Singalila National Park and
//             the surrounding region.
//           </p>

//           <a
//             href="/contact"
//             className="mt-9 inline-flex items-center gap-3 rounded-full bg-rust-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-rust-600"
//           >
//             Enquire About Your Stay
//             <ArrowRight size={18} />
//           </a>
//         </div>
//       </section>
//     </div>
//   );
// }


import React from "react";
import {
  BedDouble,
  Flame,
  Droplets,
  Zap,
  UtensilsCrossed,
  Leaf,
  Mountain,
  ArrowRight,
} from "lucide-react";

const HERO_IMG = "/images/red-panda-outpost-singalila.webp";

const SITE_URL = "https://www.redpandaoutpost.com";
const PAGE_URL = `${SITE_URL}/accommodation-at-red-panda`;
const PAGE_TITLE = "Accommodation at Red Panda Outpost | Singalila Homestay";
const PAGE_DESC =
  "Red Panda Outpost has six thoughtfully designed rooms, each with an attached bathroom, & remains true to its origins, modest yet inviting, intimate yet unpretentious.";
const PAGE_KEYWORDS = "Red Panda Outpost, Accommodation at Red Panda";

const rooms = [
  {
    img: "/images/resort-bedroom.webp",
    alt: "Red Panda Outpost ",
    title: "Thoughtful Comfort",
    desc: "Warm, welcoming rooms designed for a peaceful mountain stay.",
  },
  {
    img: "/images/living-room-fireplace.webp",
    alt: "Red Panda Outpost ",
    title: "The Fireside Lounge",
    desc: "Gather around the traditional bukhari and enjoy relaxed evenings.",
  },
  {
    img: "/images/bedroom-interior.webp",
    alt: "Red Panda Outpost ",
    title: "A Cozy Retreat",
    desc: "Simple wooden interiors with the comfort of a home away from home.",
  },
];

const foodImages = [
  {
    img: "/images/red-panda-food5.webp",
    alt: "Red Panda Outpost ",
    title: "Local Flavours",
  },
  {
    img: "/images/red-panda-food2.webp",
    alt: "Red Panda Outpost ",
    title: "Nepali Thali",
  },
  {
    img: "/images/foody.webp",
    alt: "Red Panda Outpost ",
    title: "Fresh & Seasonal",
  },
];

const facilities = [
  {
    icon: BedDouble,
    title: "Six Thoughtful Rooms",
    desc: "Intimate accommodation with attached bathrooms.",
  },
  {
    icon: Flame,
    title: "Warm Bukhari",
    desc: "Traditional fireside evenings in an old wooden house.",
  },
  {
    icon: Droplets,
    title: "Hot Water",
    desc: "Everyday comforts for a restful mountain stay.",
  },
  {
    icon: Zap,
    title: "Reliable Electricity",
    desc: "Essential facilities in a remote mountain setting.",
  },
];

function SectionHeading({ eyebrow, children, light = false }) {
  return (
    <div className="mb-7">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-rust-500">
          {eyebrow}
        </p>
      )}

      <h2
        className={`border-l-4 border-rust-500 pl-4 font-serif text-3xl font-bold leading-tight md:text-4xl ${
          light ? "text-white" : "text-[#242424]"
        }`}
      >
        {children}
      </h2>
    </div>
  );
}

function ImageCard({ item }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="h-[230px] overflow-hidden sm:h-[250px] md:h-[270px]">
        <img
          src={item.img}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="border-b-2 border-transparent p-5 transition-colors duration-300 group-hover:border-rust-500">
        <h3 className="mb-2 font-serif text-xl font-bold text-[#262626]">
          {item.title}
        </h3>

        {item.desc && (
          <p className="text-sm leading-6 text-gray-600">{item.desc}</p>
        )}
      </div>
    </article>
  );
}

export default function AccommodationPage() {
  return (
    <div className="bg-white">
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

      {/* Hero */}
      <section
        className="relative h-[600px] w-full overflow-hidden bg-cover bg-fixed bg-center sm:h-[700px] lg:h-[850px]"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      </section>

      {/* Introduction */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading eyebrow="Welcome to our homestay">
              Homestay Accommodation at Red Panda Outpost in Singalila
            </SectionHeading>

            <p className="text-base leading-8 text-gray-600">
              With just Six thoughtfully designed rooms, each with an attached
              bathroom, Red Panda Outpost remains true to its origins—modest
              yet inviting, intimate yet unpretentious.
            </p>
          </div>

          <div className="border-l border-gray-200 pl-6 lg:pl-10">
            <p className="text-base leading-8 text-gray-600">
              The heart of this space is the old wooden house, where guests
              gather every evening around a bukhari-fire over wholesome,
              home-cooked meals, sharing stories while sipping on local millet
              liquor - tongba, as the wind carries echoes of distant trails.
            </p>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-[#f6f5f1] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <SectionHeading eyebrow="Stay with us">
                Spaces Made for Slow Living
              </SectionHeading>

              <p className="max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
                Discover the warmth of wooden interiors, cozy rooms and
                welcoming spaces designed around the simplicity of mountain
                life.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {rooms.map((room) => (
              <ImageCard key={room.img} item={room} />
            ))}
          </div>
        </div>
      </section>

      {/* Comfort and Facilities */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Comfort meets simplicity">
              Everything You Need to Feel at Home
            </SectionHeading>

            <p className="mb-8 text-base leading-8 text-gray-600">
              Here, comfort meets simplicity. Reliable electricity, heating,
              and hot water ensure a restful stay, while the ever-changing
              landscapes beyond your window invite quiet contemplation. Wake
              to the call of the thrushes, set out on mist-laden trails, and
              return to the warmth of a space that feels like home.
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {facilities.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-rust-50 text-rust-500">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="mb-1 font-serif text-lg font-bold text-[#242424]">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-6 text-gray-500">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-[380px] overflow-hidden md:h-[520px]">
            <img
              src="/images/living-room-fireplace.webp"
              alt="Traditional bukhari fireplace at Red Panda Outpost"
              loading="lazy"
              className="h-full w-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Food */}
      <section className="bg-[#f6f5f1] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <SectionHeading eyebrow="A taste of the mountains">
                Food at Red Panda Outpost
              </SectionHeading>
            </div>

            <p className="text-sm leading-7 text-gray-600 md:text-base">
              We believe food is a way to experience the culture of a place. In
              line with our vision at Pugdundee Safaris, there is a strong
              focus on fresh, seasonal produce and local ingredients.
            </p>
          </div>

          <div className="my-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {foodImages.map((item) => (
              <ImageCard key={item.img} item={item} />
            ))}
          </div>

          <div className="grid gap-8 border-t border-gray-300 pt-8 md:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <UtensilsCrossed className="text-rust-500" size={22} />

                <h3 className="font-serif text-xl font-bold text-[#242424]">
                  Fresh, Local & Wholesome
                </h3>
              </div>

              <p className="text-sm leading-7 text-gray-600">
                Breakfast includes a spread of healthy options, along with a
                selection of fresh fruit, freshly brewed orthodox tea and moka
                pot coffee. For lunch each day, a comforting Nepali thali is
                served, incorporating regional flavours and recipes inspired
                by tea gardens and plantations that dot the neighbouring
                areas and the mountain town of Darjeeling. Dinner includes a
                spread of regional favourites, Indian and global options.
                Guests can sit down to a sumptuous meal that includes
                appetizers, soup and an optional main.
              </p>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-3">
                <Leaf className="text-rust-500" size={22} />

                <h3 className="font-serif text-xl font-bold text-[#242424]">
                  Responsible Dining
                </h3>
              </div>

              <p className="text-sm leading-7 text-gray-600">
                We have eliminated use of all single use plastic, tetra packs,
                and ready-to-eat foods, in line with our ethos of sustainability
                and our commitment to preserving the natural beauty of this
                fragile ecosystem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="relative overflow-hidden bg-[#222629] px-5 py-20 text-white md:px-8 md:py-28">
        <div className="absolute -right-20 -top-24 opacity-[0.06]">
          <Mountain size={350} strokeWidth={0.6} />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-rust-500">
            Discover Singalila
          </p>

          <h2 className="font-serif text-3xl font-bold leading-tight md:text-5xl">
            More Than Just a Place to Stay
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/75 md:text-base">
            At Red Panda Outpost, we welcome those who seek more than just a
            place to stay - those who long for the silence of the mountains,
            the camaraderie of the trail, and the rare privilege of walking
            among these rare, endangered creatures. Whether you come seeking
            the red panda or hope to discover the abundance of endemic flora
            and fauna unique to this region, our outpost offers you a
            front-row seat to the magic of Singalila National Park and
            the surrounding region.
          </p>

          <a
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-rust-500 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-rust-600"
          >
            Enquire About Your Stay
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
