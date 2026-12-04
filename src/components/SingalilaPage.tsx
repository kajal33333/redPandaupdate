
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function AnimatedImage({ src, alt, className = '' }) {
  return (
    <div className={`group w-full overflow-hidden rounded-2xl ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-2xl object-contain transition-transform duration-700 ease-out group-hover:scale-[1.035]"
      />
    </div>
  );
}

export default function SingalilaPage() {
  return (
    <div className="min-h-screen w-full bg-[#f7f5f0] text-[#292923]">
      <Navbar />

      <main className="w-full pt-[68px]">

        {/* BANNER - UNCHANGED */}
        <section id="story" className="w-full bg-[#e9e5dc]">
          <img
            src="/images/mountain-bg.webp"
            alt="Singalila Mountain Landscape"
            className="block h-auto w-full object-contain"
          />
        </section>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-8">

            {/* LEFT CONTENT */}
            <div className="md:col-span-6">
              <h1 className="mb-6 font-serif text-4xl font-medium leading-tight text-[#35352f] md:text-[42px]">
                Singalila National Park – Nature, Wildlife & Trekking Guide
              </h1>

              <div className="mb-7 h-px w-16 bg-[#a96343]" />

              <p className="text-base font-light leading-relaxed text-[#626057] md:text-lg">
                Singalila National park is one of the most exotic Himalayan forests located in the Darjeeling District in the West Bengal, Sikkim and Nepal tri-junction. Located on the Singalila ridge at an altitude ranging between 7,000ft to 12,000 (2500-3650m) ft above sea level, these oak, bamboo and rhododendron forests are well known for the trekking route to Sandakphu, the highest point in West Bengal along with the second highest peak of Phalut.
              </p>
            </div>

            {/* RIGHT IMAGE AND CONTENT */}
            <div className="flex flex-col items-center md:col-span-6">
              <AnimatedImage
                src="/images/hilltop-house_in-green-forest.webp"
                alt="Singalila forest"
                className="max-w-[510px]"
              />

              <p className="mt-6 max-w-[510px] text-base font-light leading-relaxed text-[#626057] md:text-lg">
                On clear days, the park offers striking panoramic views of the rugged Eastern Himalayan landscape, including four of the five highest peaks in the world―Mount Everest, Kangchenjunga, Lhotse, and Makalu. One can also witness the magnificent Khangchendzonga range, popularly known as the Sleeping Buddha due to its appearance. A journey to this distant land is sure to leave an indelible mark on the hearts and minds of those who witness it.
              </p>
            </div>

          </div>
        </section>

        {/* WILDLIFE */}
        <section className="border-y border-[#e3ded5] bg-[#f1eee7] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-6 md:px-12">

            {/* HEADING + RED PANDA CONTENT */}
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">

              <div className="flex flex-col justify-center md:col-span-6">
                <h2 className="mb-5 font-serif text-3xl font-semibold leading-tight text-[#35352f] md:text-4xl">
                  Home to unique flora and fauna
                </h2>

                <div className="mb-6 h-px w-16 bg-[#a96343]" />

                <p className="text-base font-light leading-relaxed text-[#626057] md:text-lg">
                  Singalila is one of the last strongholds where visitors can see the elusive and endangered Red Panda in the wild. Apart from the Red Panda, Singalila is home to a host of mammals including Himalayan Black bear, Clouded Leopard, Leopard Cat, Serow, Barking deer, Yellow throated marten, Wild Boar, Pangolin, Pika, Himalayan Mouse Hare, and Wild Boar, amongst others.
                </p>
              </div>

              <div className="flex items-center justify-center md:col-span-6">
                <AnimatedImage
                  src="/images/red-panda-climbing-tree.webp"
                  alt="Red Panda"
                  className="max-w-[480px]"
                />
              </div>

            </div>

            {/* BIRDWATCHING CONTENT */}
            <div className="mt-14 grid grid-cols-1 items-center gap-8 border-t border-[#ded9cf] pt-14 md:grid-cols-12 md:gap-12">

              <div className="flex justify-center md:col-span-5">
                <AnimatedImage
                  src="/images/red-flower.webp"
                  alt="Rhododendron flower"
                  className="max-w-[390px]"
                />
              </div>

              <div className="md:col-span-7">
                <p className="text-base font-light leading-relaxed text-[#626057] md:text-lg">
                  Singalila is a paradise for birdwatchers, with more than 300 species of birds found here. It has a huge list of exotic birds like: Blood pheasant, Satyr Tragopan, Kalij Pheasant, Brown Parrobills, Rufous-vented tit, fire tailed Mayzornis, golden breasted fulvetta, Rosefinchs, Bull finchs, Wren babbers, Laughing thrushes, Nuthatchs, Treecreapers, Yuhinas, Minivets, Patridges and many more.
                </p>

                <p className="mt-5 text-base font-light leading-relaxed text-[#626057] md:text-lg">
                  At Red Panda Outpost, we follow responsible birdwatching practices and strictly avoid the use of tape lures, as they can distress birds, disrupt natural behavior, and impact breeding. Our guided walks are designed to celebrate birds in their wild, undisturbed habitats - on their terms, not ours.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* FLORA - ORIGINAL CONTENT WITHOUT EXTRA HEADING */}
        <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 md:py-20">

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">

            <div className="md:col-span-7">
              <AnimatedImage
                src="/images/white-flower.webp"
                alt="White Himalayan flower"
                className="mx-auto max-w-[500px]"
              />
            </div>

            <div className="md:col-span-5">
              <p className="text-base font-light leading-relaxed text-[#626057] md:text-lg">
                Singalila’s high-altitude forests are a tapestry of ever-changing colors, home to a rich variety of Rhododendrons, Magnolias, and Oak trees. In spring (March-May), the landscape bursts into a riot of red, pink, and white rhododendron blooms, creating a breathtaking spectacle unique to these Himalayan slopes. Of the 25 species of rhododendron in the Himalayas, 18 can be found in Singalila National park and the surrounding mountains. Magnolias, azaleas and primulas add delicate pastels to the scenery, while moss-laden trees and ferns thrive in the misty air. This remarkable floral wealth contributes to the unique ecological significance of the region.
              </p>
            </div>

          </div>

          {/* AUTUMN CONTENT */}
          <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-[#ded9cf] pt-14 md:grid-cols-12 md:gap-12">

            <div className="md:col-span-6">
              <p className="text-base font-light leading-relaxed text-[#626057] md:text-lg">
                <strong className="font-semibold text-[#35352f]">Autumn (September-November)</strong> brings golden-hued forests and crisp, clear skies, making it an ideal time for panoramic views of the Kanchenjunga range. Singalila has the highest concentration of orchids in any single geographical area in the world; more than <strong className="font-semibold text-[#35352f]">600 species of orchids</strong> bloom during autumn. Throughout the year, the forests shelter rare orchids, high-altitude bamboo groves, and medicinal plants that have been used by locals for generations. Each season in Singalila offers its own quiet magic, revealing the beauty of a landscape both rugged and delicate.
              </p>
            </div>

            <div className="grid grid-cols-2 items-start gap-4 md:col-span-6 md:gap-6">

              <AnimatedImage
                src="/images/two-flowers.webp"
                alt="Himalayan flowers"
                className="max-w-[260px]"
              />

              <AnimatedImage
                src="/images/flower.webp"
                alt="Himalayan flower"
                className="mt-8 max-w-[260px] md:mt-12"
              />

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </div>
  );
}
