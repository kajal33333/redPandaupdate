import { Star, Quote } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const reviews = [
  {
    name: 'Kalyan J Ghosh',
    date: 'November 2023',
    text: 'Red Panda Outpost surpassed expectations, offering an extraordinary adventure with unmatched hospitality. I highly recommend them for a seamless and enriching travel experience.',
    rating: 5,
  },
  {
    name: 'Salil Gupta',
    date: 'April 2022',
    text: 'Totally enjoyed the expedition experience. Very well planned, organised, and run all across the days. Had a great time enjoying the hospitality, the forest walks, the commentary by the guides, and surely the occasional red panda sightings.',
    rating: 5,
  },
  {
    name: 'Ananya Roy',
    date: 'March 2024',
    text: 'The red panda sighting was surreal. Our tracker was incredible — patient, knowledgeable, and deeply connected to the forest. Coming back to the warmth of the outpost after a long day in the mist was everything.',
    rating: 5,
  },
  {
    name: 'James Whitfield',
    date: 'October 2023',
    text: 'A truly off-the-beaten-path experience. The homestay is simple but full of character, the food is hearty and home-cooked, and the guides make you feel like part of an expedition rather than a tourist.',
    rating: 5,
  },
];

function ReviewCard({ review, delay }: { review: typeof reviews[0]; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`bg-white p-8 rounded-sm shadow-md hover:shadow-xl transition-all duration-500 relative ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Quote className="absolute top-6 right-6 text-rust-200" size={40} />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <Star key={i} size={18} className="fill-rust-500 text-rust-500" />
        ))}
      </div>
      <p className="text-stone-dark/75 text-lg leading-relaxed font-light italic mb-6 pr-12">
        "{review.text}"
      </p>
      <div className="flex items-center gap-3 pt-4 border-t border-stone-card">
        <div className="w-11 h-11 rounded-full bg-rust-500 flex items-center justify-center text-white font-serif text-lg font-medium">
          {review.name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-stone-dark">{review.name}</p>
          <p className="text-sm text-stone-dark/50">{review.date}</p>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="reviews" className="py-24 md:py-32 bg-forest-50">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">Guest Reviews</p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            Stories from our travelers
          </h2>
          <div className="w-16 h-px bg-rust-400 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <ReviewCard key={review.name} review={review} delay={idx * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
