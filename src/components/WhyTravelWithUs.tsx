import { Search, Users, TreePine, Route, Leaf } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const reasons = [
  {
    number: '01',
    icon: Search,
    title: 'Expert Local Trackers',
    desc: 'Our trackers enter the forest at dawn, reading subtle signs — fresh feeding marks on bamboo, droppings, claw marks — to give you the best possible chance of a sighting.',
  },
  {
    number: '02',
    icon: Users,
    title: 'Small Groups, Deep Immersion',
    desc: 'With just six rooms and dedicated guides, every guest gets personal attention. No crowded jeeps, no rushed sightings — just quiet, patient observation in the wild.',
  },
  {
    number: '03',
    icon: TreePine,
    title: 'Rooted in the Land',
    desc: 'This was once a wooden teahouse run by a Gorkha family. We carry that legacy — humble, authentic, and deeply connected to the people and forests of Singalila.',
  },
  {
    number: '04',
    icon: Route,
    title: 'Curated Expeditions',
    desc: 'Whether you seek the red panda, the Sandakphu–Phalut trek, or 300+ bird species, every itinerary is composed around you — nothing left to chance.',
  },
  {
    number: '05',
    icon: Leaf,
    title: 'Travel That Gives Back',
    desc: 'Your stay supports local employment and red panda conservation. Over 20 local people are employed to maintain a low-impact, high-care model of wildlife tourism.',
  },
];

function ReasonCard({
  number,
  icon: Icon,
  title,
  desc,
  delay,
}: {
  number: string;
  icon: typeof Search;
  title: string;
  desc: string;
  delay: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`relative flex gap-5 p-7 bg-white rounded-sm shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-card/50 group ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="shrink-0">
        <div className="w-14 h-14 flex items-center justify-center bg-forest-50 rounded-sm group-hover:bg-rust-500 transition-colors duration-500">
          <Icon className="text-forest-700 group-hover:text-white transition-colors duration-500" size={24} />
        </div>
      </div>
      <div>
        <span className="absolute top-5 right-6 font-serif text-5xl text-stone-card/70 font-medium select-none">
          {number}
        </span>
        <h3 className="font-serif text-xl text-stone-dark mb-2 font-medium relative z-10">
          {title}
        </h3>
        <p className="text-stone-dark/60 text-sm leading-relaxed font-light relative z-10">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function WhyTravelWithUs() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="py-24 md:py-32 bg-stone-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Why Travel With Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            Five reasons to choose the outpost
          </h2>
          <div className="w-16 h-px bg-rust-400 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <ReasonCard
              key={reason.number}
              number={reason.number}
              icon={reason.icon}
              title={reason.title}
              desc={reason.desc}
              delay={idx * 100}
            />
          ))}
          <div className="flex items-center justify-center p-7 bg-forest-900 rounded-sm">
            <div className="text-center">
              <p className="font-serif text-2xl text-white/90 leading-relaxed italic">
                "In the spirit of the army outposts that stand across our remote frontiers —
                a haven for explorers."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
