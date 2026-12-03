import { Clock, MapPin, Users, Sun, ArrowRight } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const tours = [
  {
    img: 'https://images.pexels.com/photos/7885492/pexels-photo-7885492.jpeg?auto=compress&cs=tinysrgb&w=900&h=700',
    title: 'Red Panda Expedition',
    duration: '3-4 Days',
    desc: 'The flagship experience. Trackers enter the forest at dawn searching for signs of movement — fresh feeding marks on bamboo, droppings, claw marks. Guests hike in with local guides and naturalists, walking quietly through dense woodland trails in search of a flash of red fur in the treetops.',
    highlights: [
      'Experienced local trackers',
      'Naturalist-guided forest walks',
      'High sighting probability',
    ],
  },
  {
    img: 'https://images.pexels.com/photos/34775561/pexels-photo-34775561.jpeg?auto=compress&cs=tinysrgb&w=900&h=700',
    title: 'Sandakphu-Phalut Trek',
    duration: '5-6 Days',
    desc: "The classic Singalila Ridge trek. Sweeping views of the Sleeping Buddha — the iconic silhouette of the Kanchenjunga massif — and the rare sight of four of the world's highest peaks from a single trail. Walk from India into Nepal and back along ancient border paths.",
    highlights: [
      'Views of Mt. Everest & Kangchenjunga',
      'Rhododendron & oak forest trails',
      'Highest point in West Bengal',
    ],
  },
  {
    img: 'https://images.pexels.com/photos/30158911/pexels-photo-30158911.jpeg?auto=compress&cs=tinysrgb&w=900&h=700',
    title: 'Himalayan Wildlife & Birding',
    duration: '2-3 Days',
    desc: 'Beyond the red panda, Singalila is home to over 300 bird species, Himalayan goral, barking deer, and the occasional leopard. A relaxed pace for those who want to soak in the forest, the mist, and the mountain silence with experienced spotters.',
    highlights: [
      '300+ bird species',
      'Diverse Himalayan fauna',
      'Photography-focused pace',
    ],
  },
];

function TourRow({ tour, idx }: { tour: typeof tours[0]; idx: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reversed = idx % 2 === 1;

  return (
    <div
      ref={ref}
      className={`grid lg:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
    >
      <div className={`img-zoom rounded-sm overflow-hidden shadow-xl ${reversed ? 'lg:order-2' : ''}`}>
        <img src={tour.img} alt={tour.title} className="w-full h-[400px] object-cover" />
      </div>
      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-rust-500 font-serif text-5xl font-medium">0{idx + 1}</span>
          <div className="h-px flex-1 bg-rust-400/30" />
          <span className="text-xs text-stone-dark/50 tracking-widest uppercase">{tour.duration}</span>
        </div>
        <h3 className="font-serif text-3xl text-stone-dark mb-5 font-medium">{tour.title}</h3>
        <p className="text-stone-dark/70 text-base leading-relaxed mb-6 font-light">{tour.desc}</p>
        <ul className="space-y-2.5 mb-8">
          {tour.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 text-stone-dark/75 font-light">
              <span className="w-1.5 h-1.5 rounded-full bg-rust-500" />
              {h}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 px-7 py-3 bg-forest-700 hover:bg-forest-800 text-white text-sm font-medium rounded-sm transition-all duration-300 hover:shadow-lg group"
        >
          Enquire about this tour
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
}

export default function Tours() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section>
  
     {/* <section id="tours" className="py-24 md:py-32 bg-forest-50 relative overflow-hidden"> */}
      {/* <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Expeditions & Tours
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            Journeys into the mist
          </h2>
          <div className="w-16 h-px bg-rust-400 mx-auto mb-6" />
          <p className="text-stone-dark/70 text-lg leading-relaxed font-light">
            Whether you come in search of the elusive red panda, to walk the
            iconic Sandakphu-Phalut trail, or simply to experience the beauty of
            the Eastern Himalayas, every journey through Singalila leaves a
            lasting impression.
          </p>
        </div>

        <div className="space-y-20">
          {tours.map((tour, idx) => (
            <TourRow key={tour.title} tour={tour} idx={idx} />
          ))}
        </div>
      </div> */}
      
      </section>
  );
}
