
import { useInView } from '@/hooks/useInView';

export default function Story() {
  const { ref: textRef, inView: textInView } = useInView<HTMLDivElement>();
  const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>();

  return (
    <section id="story" className="py-24 md:py-32 bg-stone-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT SIDE - HIMALAYAS AND RED PANDA IMAGES */}
          <div
            ref={imgRef}
            className={`relative transition-all duration-1000 ${
              imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            {/* Main Eastern Himalayas Image */}
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src="/public/images/eastern-himalayas.webp"
                alt="Eastern Himalayas mountain landscape"
                className="w-full h-[520px] object-cover"
              />
            </div>

            {/* Small Red Panda Image */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 w-48 h-48 lg:w-64 lg:h-64 rounded-sm overflow-hidden shadow-xl border-8 border-stone-bg hidden md:block">
              <img
                src="/public/images/panda.webp"
                alt="Red panda in its natural habitat"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Border */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-rust-400/40 rounded-sm hidden md:block" />
          </div>

          {/* RIGHT SIDE - SINGALILA CONTENT */}
          <div
            ref={textRef}
            className={`transition-all duration-1000 ${
              textInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              Singalila National Park
            </p>

            <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
              Singalila National Park – Nature, Wildlife & Trekking Guide
            </h2>

            <div className="w-16 h-px bg-rust-400 mb-8" />

            <p className="text-stone-dark/75 text-lg leading-relaxed mb-6 font-light">
              Singalila National park is one of the most exotic Himalayan forests
              located in the Darjeeling District in the West Bengal, Sikkim and
              Nepal tri-junction. Located on the Singalila ridge at an altitude
              ranging between 7,000ft to 12,000 (2500-3650m) ft above sea level,
              these oak, bamboo and rhododendron forests are well known for the
              trekking route to Sandakphu, the highest point in West Bengal along
              with the second highest peak of Phalut.
            </p>

            <p className="text-stone-dark/75 text-lg leading-relaxed font-light">
              On clear days, the park offers striking panoramic views of the
              rugged Eastern Himalayan landscape, including four of the five
              highest peaks in the world―Mount Everest, Kangchenjunga, Lhotse,
              and Makalu. One can also witness the magnificent Khangchendzonga
              range, popularly known as the Sleeping Buddha due to its appearance.
              A journey to this distant land is sure to leave an indelible mark
              on the hearts and minds of those who witness it.
            </p>
             <a
              href="/singalila"
              className="inline-block mt-2 text-rust-500 hover:text-stone-dark border-b border-rust-400 pb-1 text-sm tracking-widest uppercase font-medium transition-colors duration-300"
            >
              Read More →
            </a>
          </div>
          

        </div>
        
      </div>
    </section>
  );
}
