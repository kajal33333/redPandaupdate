import { Leaf, Eye, Heart } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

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

  return (
    <section id="red-panda" className="py-24 md:py-32 bg-forest-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/20614262/pexels-photo-20614262.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div
            ref={textRef}
            className={`order-2 lg:order-1 transition-all duration-1000 ${
              textInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <p className="text-rust-300 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              About the Red Panda
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6 font-medium">
              The fire fox of the Eastern Himalayas
            </h2>
            <div className="w-16 h-px bg-rust-400 mb-8" />
            <p className="text-white/75 text-lg leading-relaxed mb-6 font-light">
              The red panda (Ailurus fulgens fulgens), often called the fire fox,
              is one of the most enchanting creatures of the Eastern Himalayas —
              found across India, Nepal, Myanmar and Bhutan. With its fiery red
              coat, masked face, and bushy ringed tail, it looks like a character
              straight out of a storybook.
            </p>
            <p className="text-white/75 text-lg leading-relaxed mb-10 font-light">
              These gentle animals make their homes in the region's high-altitude
              forests, moving discreetly among the bamboo, rhododendron and oak
              trees. Singalila National Park is one of the last remaining
              strongholds where you can observe them in the wild.
            </p>

            <div className="space-y-5">
              {facts.map((fact, idx) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className={`flex items-center gap-4 p-4 bg-white/5 rounded-sm border border-white/10 hover:border-rust-400/40 transition-all duration-500 ${
                      textInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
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
            className={`order-1 lg:order-2 relative transition-all duration-1000 ${
              imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="img-zoom rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/7204747/pexels-photo-7204747.jpeg?auto=compress&cs=tinysrgb&w=900&h=1100"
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
