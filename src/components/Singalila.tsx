import { useInView } from '@/hooks/useInView';

const stats = [
  { value: '7,000-12,000', label: 'Feet above sea level' },
  { value: '4', label: 'Highest peaks visible' },
  { value: '300+', label: 'Bird species recorded' },
  { value: 'India - Nepal', label: 'Cross-border forest' },
];

export default function Singalila() {
  const { ref, inView } = useInView<HTMLDivElement>();
  
  return (
    <section>
    {/* <section id="singalila" className="relative py-24 md:py-32 overflow-hidden"> */}
    {/* //   <div className="absolute inset-0">
    //     <img */}
    {/* //       src="https://images.pexels.com/photos/29622178/pexels-photo-29622178.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
    //       alt="Snow-covered Himalayan peaks at sunrise"
    //       className="w-full h-full object-cover"
    //     />
    //     <div className="absolute inset-0 bg-stone-dark/75" />
    //   </div> */}

    {/* //   <div ref={ref} className={`relative max-w-7xl mx-auto px-6 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
    //     <div className="max-w-3xl">
    //       <p className="text-rust-300 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
    //         Singalila National Park
    //       </p>
    //       <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6 font-medium">
    //         Where India meets Nepal, and mountains meet the sky
    //       </h2>
    //       <div className="w-16 h-px bg-rust-400 mb-8" />
    //       <p className="text-white/80 text-lg leading-relaxed mb-6 font-light">
    //         Located on the Singalila Ridge at the Darjeeling District tri-junction
    //         of West Bengal, Sikkim and Nepal, Singalila National Park is one of
    //         the most exotic Himalayan forests in India. These oak, bamboo and
    //         rhododendron forests are home to the elusive red panda and legendary
    //         trekking routes to Sandakphu — the highest point in West Bengal.
    //       </p>
    //       <p className="text-white/80 text-lg leading-relaxed font-light">
    //         Where else can you wake up in India, spend the afternoon walking
    //         through Nepal, and watch the first rays of sunrise illuminate both
    //         Mount Everest and Kangchenjunga from the same trail?
    //       </p>
    //     </div>

    //     <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
    //       {stats.map((stat, idx) => (
    //         <div
    //           key={stat.label}
    //           className={`text-center p-6 bg-white/5 backdrop-blur-sm rounded-sm border border-white/10 hover:border-rust-400/40 transition-all duration-500 ${
    //             inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
    //           }`}
    //           style={{ transitionDelay: `${idx * 120 + 400}ms` }}
    //         >
    //           <p className="font-serif text-3xl md:text-4xl text-rust-300 mb-2 font-medium">{stat.value}</p>
    //           <p className="text-white/60 text-sm tracking-wide font-light">{stat.label}</p>
    //         </div>
    //       ))}
    //     </div>
    //   </div>
    // </section> */}

    </section>
  );
}
