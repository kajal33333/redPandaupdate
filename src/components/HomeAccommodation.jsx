




import React, { useState } from "react";
import {
  BedDouble,
  Flame,
  UtensilsCrossed,
  Bath,
  ArrowRight,
} from "lucide-react";

const amenities = [
  { icon: BedDouble, label: "Wooden Interiors" },
  { icon: Flame, label: "Fireside Evenings" },
  { icon: UtensilsCrossed, label: "Local Cuisine" },
  { icon: Bath, label: "Hot Water" },
];

const rooms = [
  {
    img: "/images/living-room-fireplace.webp",
    alt: "Red Panda Outpost accommodation and dining facilities",
    title: "The Fireside Lounge",
    desc: "Enjoy cosy wooden interiors and warm evenings by the fireplace.",
  },
  {
    img: "/images/bedroom-interior.webp",
    alt: "Red Panda Outpost accommodation and dining facilities",
    title: "The Mountain Retreat",
    desc: "Relax in comfortable rooms surrounded by the beauty of the Himalayas.",
  },
  {
    img: "/images/red-panda-food4.webp",
    alt: "Red Panda Outpost accommodation and dining facilities",
    title: "Flavours of the Himalayas",
    desc: "Savour fresh home-style meals with authentic Himalayan flavours.",
  },
  {
    img: "/images/exterior-evening-view.webp",
    alt:"Red Panda Outpost accommodation and dining facilities",
    title: "The Himalayan Homestead",
    desc: "Enjoy serene mountain views and charming traditional Himalayan architecture."
  },
  {
    img: "/images/red-pnda-acco2.webp",
    alt: "Red Panda Outpost accommodation and dining facilities",
    title: "Warm Wooden Interiors",
    desc: "Relax in cosy wooden interiors and enjoy warm, peaceful evenings by the fireplace.",
  },
  {
    img: "/images/red-pnda-acco1.webp",
    alt: "Red Panda Outpost accommodation and dining facilities",
    title: "Comfort in the Mountains",
    desc: "Enjoy comfortable stays with warm interiors and a serene mountain atmosphere.",
  },

];



function RoomCard({ img, title, desc }) {


  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e5e3d8] bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
      {/* Room Image */}
      <div className="h-64 overflow-hidden">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Room Details */}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="mb-3 font-serif text-2xl font-medium text-[#293b2e]">
          {title}
        </h3>

        <p className="text-sm font-light leading-relaxed text-[#62665d] md:text-base">
  {desc}
</p>

        {/* Read More / Read Less */}
       

        {/* Amenities */}
        <div className="mt-auto mt-6 flex flex-wrap gap-x-4 gap-y-3 border-t border-[#eee7dc] pt-5">
          {amenities.map((am) => {
            const Icon = am.icon;

            return (
              <div
                key={am.label}
                className="flex items-center gap-1.5 text-xs text-[#62665d]"
              >
                <Icon
                  size={15}
                  className="shrink-0 text-[#a96343]"
                />
                <span>{am.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
}

export default function Accommodation() {
  return (
    <section
      id="accommodation"
      className="relative overflow-hidden bg-gradient-to-b from-[#eef3e9] via-[#f8f7f0] to-[#f1eee4] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-rust-500 md:text-sm">
            Your Mountain Stay
          </p>

          <h2 className="mb-6 font-serif text-4xl font-medium leading-tight text-stone-dark md:text-5xl">
          Accommodation and Food
          </h2>

          <div className="mx-auto mb-6 h-px w-16 bg-rust-500" />

          <p className="text-base font-light leading-relaxed text-stone-dark/70 md:text-lg">
          With just <strong>Six thoughtfully designed rooms, each with an attached bathroom, Red Panda Outpost</strong> remains true to its origins—modest yet inviting, intimate yet unpretentious. The heart of this space is the <strong>old wooden house.</strong>
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard
              key={room.title}
              img={room.img}
              title={room.title}
              desc={room.desc}
            />
          ))}
        </div>
        {/* Accommodation & Food CTA */}
<div className="mt-10 rounded-xl bg-[#203b2d] px-6 py-8 md:px-10 md:py-10">

<p className="mb-3 text-xs font-semibold tracking-[3px] text-rust-500">
  STAY • SAVOUR • EXPERIENCE
</p>

<div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

  <div className="max-w-2xl">
    <h3 className="font-serif text-2xl leading-snug text-white md:text-3xl">
      Comfortable Stays & Flavours of the Himalayas
    </h3>

    <p className="mt-3 text-sm leading-7 text-white/75">
      Settle into our cosy mountain rooms and savour freshly prepared
      local meals. Experience the warmth, simplicity and hospitality
      of Red Panda Outpost.
    </p>
  </div>

  <a
    href="/accommodation"
    className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-rust-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-rust-600"
  >
    Explore Our Experience
    <ArrowRight size={16} />
  </a>

</div>
</div>
      </div>
    </section>
  );
}

