
  import { Leaf, Eye, Heart, ArrowRight } from 'lucide-react';
  import { useInView } from '@/hooks/useInView';
  import { useState } from 'react';

  const facts = [
    {
      icon: Leaf,
      label: 'Diet',
      value: 'Bamboo, berries, blossoms',
    },
    {
      icon: Eye,
      label: 'Habitat',
      value: 'Eastern Himalayan forests, 7,000–12,000 ft',
    },
    {
      icon: Heart,
      label: 'Status',
      value: 'Endangered — fewer than 10,000 in the wild',
    },
  ];

  export default function RedPanda() {
    const { ref: textRef, inView: textInView } = useInView<HTMLDivElement>();
    const { ref: imgRef, inView: imgInView } = useInView<HTMLDivElement>();
    const [isExpanded, setIsExpanded] = useState(false);

    return (
      <section id="red-panda" className="py-24 md:py-32 bg-forest-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/pandanew2.webp"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div
              ref={textRef}
              className={`order-2 lg:order-1 transition-all duration-1000 ${textInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                }`}
            >
              <p className="text-rust-300 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
                About the Red Panda
              </p>

              {/* <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6 font-medium">
                The fire fox of the Eastern Himalayas
              </h2> */}

              <div className="w-16 h-px bg-rust-400 mb-8" />

              <div className="space-y-6">
                <p className="text-white/75 text-lg leading-relaxed font-light">
                  The <strong className="font-semibold text-white">red panda</strong> (<em>Ailurus fulgens fulgens</em>), often called the <strong className="font-semibold text-white">fire fox</strong>, is one of the most enchanting creatures of the Eastern Himalayas, found across India, Nepal, Myanmar and Bhutan. With its <strong className="font-semibold text-white">fiery red coat, masked face, and bushy ringed tail</strong>, it looks like a cute character straight out of a storybook.
                </p>

                <p className="text-white/75 text-lg leading-relaxed font-light">
                  Solitary and shy, red pandas spend most of their time high up in the canopy, moving gracefully through the branches. They are mostly <strong className="font-semibold text-white">crepuscular</strong>, meaning they are most active during the early morning and late afternoon. Despite their classification as carnivores, <strong className="font-semibold text-white">they are primarily bamboo eaters</strong>, though they also snack on Rhododendron flowers, fruits, berries, mushrooms, and even small insects.
                </p>

                <div
                  className={`grid transition-all duration-700 ease-in-out ${isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <div className="space-y-6">
                      <p className="text-white/75 text-lg leading-relaxed font-light">
                        The red panda is the sole survivor of the Ailurus family (derived from the Greek word meaning “cat”). When threatened, they stand on their <strong className="font-semibold text-white">hind legs</strong> to appear larger — a charming yet fierce display from such a small creature. In the dense forests of <strong className="font-semibold text-white">Singalila National Park</strong>, they find refuge amidst the challenges brought about by habitat loss due to human activities and fragmentation, predators like leopards and feral dogs, disease, poaching and climate change.
                      </p>

                      <p className="text-white/75 text-lg leading-relaxed font-light">
                        Once found abundantly across Eurasia, <strong className="font-semibold text-white">Singalila National Park and Tinchule Forest</strong> are one of the last strongholds of this endangered species, offering a rare chance to glimpse these elusive creatures in the wild. This arboreal creature thrives only in pristine, high-altitude forests. With careful tracking and patient observation, <strong className="font-semibold text-white">catching even a fleeting glimpse of a red panda in the wild is a once-in-a-lifetime encounter</strong>, a reminder of how precious, resilient yet fragile this species truly is.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-6 flex items-center gap-2 text-rust-300 hover:text-white text-sm tracking-widest uppercase font-medium transition-all duration-300 group"
                aria-expanded={isExpanded}
              >
                {isExpanded ? 'Read Less' : 'Read More'}
                <ArrowRight
                  size={16}
                  className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'group-hover:translate-x-1'
                    }`}
                />
              </button>

              <div className="space-y-5 mt-10">
                {facts.map((fact, idx) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className={`flex items-center gap-4 p-4 bg-white/5 rounded-sm border border-white/10 hover:border-rust-400/40 transition-all duration-500 ${textInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                      style={{ transitionDelay: `${idx * 150 + 300}ms` }}
                    >
                      <div className="w-12 h-12 flex items-center justify-center bg-rust-500/20 rounded-sm shrink-0">
                        <Icon className="text-rust-300" size={22} />
                      </div>
                      <div>
                        <p className="text-rust-300 text-xs tracking-widest uppercase font-medium">
                          {fact.label}
                        </p>
                        <p className="text-white/85 text-base font-light">{fact.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              ref={imgRef}
              className={`order-1 lg:order-2 relative transition-all duration-1000 ${imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
            >
              <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
                <img
                  src="/images/pandanew2.webp"
                  alt="Close-up of a red panda among trees"
                  className="w-full h-[600px] object-cover"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-rust-400/40 rounded-sm hidden md:block" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-rust-500/20 rounded-sm hidden md:block" />
            </div>
          </div>
        </div>
      </section>
    );
  }
