




import React from "react";

const SingalilaPages = () => {
  const images_sec1 = [
    {
      src: "/images/red-panda-climbing-tree.webp",
      alt: "Red Panda climbing a tree in Singalila National Park",
    },
    {
      src: "/images/red-flower.webp",
      alt: "Red flower in Singalila National Park",
    },
    {
      src: "/images/white-flower.webp",
      alt: "White flower in Singalila National Park",
    },
  ];

  const images_sec2 = [
    {
      src: "/images/hilltop-house_in-green-forest.webp",
      alt: "Hilltop house surrounded by green forest",
    },
    {
      src: "/images/two-flowers.webp",
      alt: "Two flowers in the Himalayan forest",
    },
    {
      src: "/images/flower.webp",
      alt: "Flower in Singalila National Park",
    },
  ];

  return (
    <main className="bg-[#faf9f5] text-[#293b2d]">

      {/* HERO SECTION */}
      <section
  className="relative flex min-h-[480px] items-center overflow-hidden bg-[url('/images/mountain-bg.webp')] bg-fixed bg-cover bg-center bg-no-repeat md:min-h-[700px]"
>
  {/* Dark Overlay */}
  <div  />

  {/* Content */}
  <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-12">
    {/* Your existing hero content */}
  </div>
</section>

      {/* INTRODUCTION */}
   

<section className="bg-[#faf9f5] px-6 py-16 md:px-12 md:py-24">
  <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-1 ">

    {/* LEFT: HEADING */}
    <div>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#c75c2a]">
        Discover Singalila
      </p>

      <h2 className="font-serif text-4xl leading-tight text-[#293b2d] md:text-5xl">
        Singalila National Park
        <span className="mt-2 block text-2xl font-normal italic text-[#c75c2a] md:text-3xl">
          Nature, Wildlife &amp; Trekking Guide
        </span>
      </h2>

      <div className="mt-6 h-[2px] w-16 bg-[#c75c2a]" />
    </div>

    {/* RIGHT: CONTENT */}
    <div className="space-y-5">
      <p className="text-[15px] leading-8 text-[#62695f] md:text-base">
        <span className="font-medium text-[#293b2d]">
          Singalila National Park is one of the most exotic Himalayan forests
          located in the Darjeeling District in the West Bengal, Sikkim and Nepal
          tri-junction.
        </span>{" "}
        Located on the Singalila ridge at an altitude ranging between 7,000ft
        to 12,000 (2500-3650m) ft above sea level, these oak, bamboo and
        rhododendron forests are well known for the trekking route to
        Sandakphu, the highest point in West Bengal along with the second
        highest peak of Phalut.
      </p>

      <p className="text-[15px] leading-8 text-[#62695f] md:text-base">
        On clear days, the park offers striking panoramic views of the rugged
        Eastern Himalayan landscape, including four of the five highest peaks
        in the world—Mount Everest, Kangchenjunga, Lhotse, and Makalu. One can
        also witness the magnificent Khangchendzonga range, popularly known as
        the Sleeping Buddha due to its appearance. A journey to this distant
        land is sure to leave an indelible mark on the hearts and minds of
        those who witness it.
      </p>
    </div>

  </div>
</section>



      {/* WILDLIFE SECTION */}
      <section className="bg-[#eaece3] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">

          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#c75c2a]">
              Life in the Forest
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl">
              Home to unique
              <span className="italic text-[#c75c2a]">
                {" "}flora & fauna
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#62695f]">
              A sanctuary of extraordinary biodiversity, where
              rare Himalayan wildlife and vibrant birdlife thrive
              in their natural surroundings.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 md:items-center">

            <div className="relative overflow-hidden rounded-sm">
              <img
                src="/images/red-panda-climbing-tree.webp"
                alt="Red Panda in its natural habitat"
                className="h-[380px] w-full object-cover transition duration-700 hover:scale-105 md:h-[520px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-xs uppercase tracking-[0.25em] text-white/80">
                  A rare Himalayan treasure
                </p>
                <h3 className="mt-2 font-serif text-3xl italic">
                  The Red Panda
                </h3>
              </div>
            </div>

            <div className="space-y-6 text-[15px] leading-8 text-[#62695f] md:pl-8 md:text-base">
              <p>
                Singalila is one of the last strongholds where
                visitors can see the elusive and endangered Red
                Panda in the wild. Apart from the Red Panda,
                Singalila is home to a host of mammals including
                <strong className="text-[#c75c2a]">
                  {" "}Himalayan Black bear, Clouded Leopard,
                  Leopard Cat, Serow, Barking deer, Yellow throated
                  marten, Wild Boar, Pangolin, Pika, Himalayan Mouse
                  Hare, and other fascinating species.
                </strong>
              </p>

              <p>
                Singalila is a paradise for birdwatchers, with more
                than 300 species of birds found here. It has a huge
                list of exotic birds like:
                <strong className="text-[#c75c2a]">
                  {" "}Blood pheasant, Satyr Tragopan, Kalij Pheasant,
                  Brown Parrobills, Rufous-vented tit, Fire-tailed
                  Myzornis, Golden-breasted Fulvetta, Rosefinchs,
                  Bull finchs, Wren babblers, Laughing thrushes,
                  Nuthatches, Treecreapers, Yuhinas, Minivets and
                  many more.
                </strong>
              </p>

              <div className="border-l-2 border-[#c75c2a] pl-5">
                <p className="text-sm italic leading-7 text-[#56634f]">
                  At Red Panda Outpost, we follow responsible
                  birdwatching practices and strictly avoid the
                  use of tape lures, as they can distress birds,
                  disrupt natural behavior, and impact breeding.
                  Our guided walks celebrate birds in their wild,
                  undisturbed habitats — on their terms, not ours.
                </p>
              </div>
            </div>
          </div>

          {/* WILDLIFE IMAGE GALLERY */}
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {images_sec1.map((img, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-sm"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[350px]"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FLORA SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-28">

        <div className="grid gap-12 md:grid-cols-[1fr_0.85fr] md:items-center">

          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#c75c2a]">
              The Colours of Nature
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
              A forest painted
              <span className="italic text-[#c75c2a]">
                {" "}by nature.
              </span>
            </h2>

            <div className="mt-7 h-[2px] w-20 bg-[#a88b5b]" />

            <p className="mt-8 text-[15px] leading-8 text-[#62695f] md:text-base">
              Singalila’s high-altitude forests are a tapestry of
              ever-changing colors, home to a rich variety of
              <strong className="text-[#c75c2a]">
                {" "}Rhododendrons, Magnolias, and Oak trees. In
                spring (March-May), the landscape bursts into a
                riot of red, pink, and white rhododendron blooms,
              </strong>
              creating a breathtaking spectacle unique to these
              Himalayan slopes.
            </p>

            <p className="mt-5 text-[15px] leading-8 text-[#62695f] md:text-base">
              Of the 25 species of rhododendron in the Himalayas,
              18 can be found in Singalila National Park and the
              surrounding mountains. Magnolias, azaleas and
              primulas add delicate pastels to the scenery, while
              moss-laden trees and ferns thrive in the misty air.
              This remarkable floral wealth contributes to the
              unique ecological significance of the region.
            </p>
          </div>

          <div className="relative">
            <img
              src="/images/white-flower.webp"
              alt="Himalayan flower"
              className="h-[420px] w-full object-cover md:h-[570px]"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full border border-[#b9b49e]" />
          </div>

        </div>

        {/* FLOWER GALLERY */}
        <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {images_sec2.map((img, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-sm"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[380px]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* SEASONS SECTION */}
      <section className="relative overflow-hidden bg-[#263b2d] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">

          <div className="grid gap-12 md:grid-cols-2 md:items-center">

            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#c75c2a]">
                Every Season, A New Story
              </p>

              <h2 className="font-serif text-4xl leading-tight md:text-6xl">
                Nature's changing
                <span className="italic text-[#c75c2a]">
                  {" "}canvas.
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-[15px] leading-8 text-white/75 md:text-base">
              <p>
                <strong className="text-[#c75c2a]">
                  Autumn (September-November)
                </strong>{" "}
                brings golden-hued forests and crisp, clear skies,
                making it an ideal time for panoramic views of the
                Kanchenjunga range.
              </p>

              <p>
                Singalila has the highest concentration of orchids
                in any single geographical area in the world; more
                than <strong className="text-white">600 species of orchids</strong>{" "}
                bloom during autumn. Throughout the year, the
                forests shelter rare orchids, high-altitude bamboo
                groves, and medicinal plants that have been used
                by locals for generations.
              </p>

              <p className="font-serif text-xl italic text-[#c75c2a]">
                Each season in Singalila offers its own quiet magic.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="bg-[#faf9f5] px-6 py-20 text-center md:py-28">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#c75c2a]">
          Experience the Himalayas
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Discover the beauty of
          <span className="italic text-[#c75c2a]">
            {" "}the wild.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#c75c2a]">
          Step into the enchanting forests of Singalila and
          experience the extraordinary beauty of the Eastern
          Himalayas.
        </p>

        <a
          href="/contact"
          className="mt-9 inline-flex items-center border border-[#c75c2a] bg-[#c75c2a] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-transparent hover:text-[#c75c2a]"
        >
          Plan Your Experience
          <span className="ml-3 text-lg">↗</span>
        </a>
      </section>

    </main>
  );
};

export default SingalilaPages;
