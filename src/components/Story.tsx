import { useInView } from '@/hooks/useInView';

export default function Story() {
  const { ref: textRef, inView: textInView } = useInView<HTMLDivElement>();
  const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>();

  return (
    <section id="story" className="py-24 md:py-32 bg-stone-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div
            ref={imgRef}
            className={`relative transition-all duration-1000 ${
              imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/8096682/pexels-photo-8096682.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100"
                alt="Warm wood stove with firewood in a mountain cabin"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 lg:-right-8 w-48 h-48 lg:w-64 lg:h-64 rounded-sm overflow-hidden shadow-xl border-8 border-stone-bg hidden md:block">
              <img
                src="https://images.pexels.com/photos/30158901/pexels-photo-30158901.jpeg?auto=compress&cs=tinysrgb&w=600&h=600"
                alt="Mist-covered pine forests in the Himalayas"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-rust-400/40 rounded-sm hidden md:block" />
          </div>

          <div
            ref={textRef}
            className={`transition-all duration-1000 ${
              textInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
              A haven for explorers seeking the wild beauty of Singalila
            </h2>
            <div className="w-16 h-px bg-rust-400 mb-8" />
            <p className="text-stone-dark/75 text-lg leading-relaxed mb-6 font-light">
              Perched on the misty ridges of Jaubari, a small village nestled on
              the India-Nepal border near Singalila National Park, Red Panda
              Outpost is an intimate homestay for travelers drawn to the wild —
              and the starting point for one of the most sought-after red panda
              tours in India.
            </p>
            <p className="text-stone-dark/75 text-lg leading-relaxed mb-6 font-light">
              The land carries a legacy: it was once a simple wooden teahouse run
              by a local family whose roots trace back to Gorkha soldiers. Drawing
              inspiration from the army outposts that stand like quiet sentinels
              across the remote frontiers of our nation, we named our homestay
              Red Panda Outpost.
            </p>
            <p className="text-stone-dark/75 text-lg leading-relaxed font-light">
              After a day spent tracking through mist-laden forests in search of a
              flash of red fur in the treetops, this humble sanctuary offers quiet
              refuge — a hot meal, a warm bed, a cosy fire, and the company of
              like-minded travelers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
