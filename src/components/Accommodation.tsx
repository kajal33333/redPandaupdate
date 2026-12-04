// import { useState } from 'react';
// import { BedDouble, Flame, UtensilsCrossed, Bath } from 'lucide-react';
// import { useInView } from '@/hooks/useInView';

// const amenities = [
//   { icon: BedDouble, label: 'Attached bathrooms' },
//   { icon: Flame, label: 'Bukhari fire evenings' },
//   { icon: UtensilsCrossed, label: 'Home-cooked meals' },
//   { icon: Bath, label: 'Hot water & comfort' },
// ];

// const rooms = [
//   {
//     img: 'https://images.pexels.com/photos/35355333/pexels-photo-35355333.jpeg?auto=compress&cs=tinysrgb&w=800&h=700',
//     title: 'The Gorkha Room',
//     desc: "A nod to the land's legacy — the family who once ran the teahouse traced their roots to Gorkha soldiers. Warm wooden interiors with mountain-facing windows.",
//   },
//   {
//     img: 'https://images.pexels.com/photos/5784432/pexels-photo-5784432.jpeg?auto=compress&cs=tinysrgb&w=800&h=700',
//     title: 'The Singalila Suite',
//     desc: 'Spacious corner room with sweeping views of the ridge. Fall asleep to the sound of wind through bamboo and wake to mist rolling over the Nepal border.',
//   },
//   {
//     img: 'https://images.pexels.com/photos/7746106/pexels-photo-7746106.jpeg?auto=compress&cs=tinysrgb&w=800&h=700',
//     title: 'The Jaubari Room',
//     desc: 'Named after the village it calls home. Cosy and quiet, with a bukhari-style fireplace and a window that frames the rhododendron grove outside.',
//   },
// ];

// function RoomCard({
//   img,
//   title,
//   desc,
//   delay,
// }: {
//   img: string;
//   title: string;
//   desc: string;
//   delay: number;
// }) {
//   const { ref, inView } = useInView<HTMLDivElement>();
//   return (
//     <div
//       ref={ref}
//       className={`group bg-white rounded-sm overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 ${
//         inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
//       }`}
//       style={{ transitionDelay: `${delay}ms` }}
//     >
//       <div className="img-zoom h-64 overflow-hidden">
//         <img src={img} alt={title} className="w-full h-full object-cover" />
//       </div>
//       <div className="p-7">
//         <h3 className="font-serif text-2xl text-stone-dark mb-3 font-medium">{title}</h3>
//         <p className="text-stone-dark/65 text-base leading-relaxed font-light mb-5">{desc}</p>
//         <div className="flex flex-wrap gap-3 pt-4 border-t border-stone-card">
//           {amenities.map((am) => {
//             const Icon = am.icon;
//             return (
//               <div key={am.label} className="flex items-center gap-1.5 text-xs text-stone-dark/55">
//                 <Icon size={15} className="text-rust-400" />
//                 {am.label}
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Accommodation() {
//   const { ref, inView } = useInView<HTMLDivElement>();

//   return (
//     <section>
//     {/* <section id="accommodation" className="py-24 md:py-32 bg-stone-bg overflow-hidden"> */}
//       {/* <div className="max-w-7xl mx-auto px-6">
//         <div
//           ref={ref}
//           className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
//             inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
//           }`}
//         >
//           <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
//             Accommodation
//           </p>
//           <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
//             Six rooms, intimate and unpretentious
//           </h2>
//           <div className="w-16 h-px bg-rust-400 mx-auto mb-6" />
//           <p className="text-stone-dark/70 text-lg leading-relaxed font-light">
//             With just six thoughtfully designed rooms, each with an attached
//             bathroom, Red Panda Outpost remains true to its origins — modest yet
//             inviting, intimate yet unpretentious.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {rooms.map((room, idx) => (
//             <RoomCard
//               key={room.title}
//               img={room.img}
//               title={room.title}
//               desc={room.desc}
//               delay={idx * 120}
//             />
//           ))}
//         </div>

//         <div className="mt-16 text-center">
//           <p className="font-serif text-2xl text-stone-dark/60 italic max-w-3xl mx-auto leading-relaxed">
//             "The heart of this space is the old wooden house, where guests gather
//             every evening around a bukhari-fire over wholesome, home-cooked meals,
//             sharing stories while sipping on local millet liquor — tongba."
//           </p>
//         </div>
//       </div> */}
//     </section>
//   );
// }
