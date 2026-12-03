import { useInView } from '@/hooks/useInView';

export default function FounderNote() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    // <section className="py-24 md:py-32 bg-forest-800 relative overflow-hidden">
    <section>
      {/* <div className="absolute inset-0 opacity-5">
        <img
          src="https://images.pexels.com/photos/37191757/pexels-photo-37191757.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div
        ref={ref}
        className={`relative max-w-3xl mx-auto px-6 text-center transition-all duration-1000 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <p className="text-rust-300 text-sm tracking-[0.3em] uppercase mb-6 font-medium">
          A Note from the Founder
        </p>
        <div className="text-5xl text-rust-400/40 font-serif leading-none mb-4">"</div>
        <blockquote className="font-serif text-2xl md:text-3xl text-white/85 leading-relaxed italic font-light">
          For generations, this land has been a crossroads — of borders, of
          cultures, of soldiers and explorers. We built Red Panda Outpost to
          honor that legacy: a simple place where travelers drawn to the wild can
          find rest, warmth, and the quiet thrill of sharing a forest with one of
          the rarest creatures on earth. Every guest who walks our trails
          contributes to keeping that forest alive.
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="w-10 h-10 rounded-full bg-rust-500 flex items-center justify-center text-white font-serif text-lg font-medium">
            R
          </div>
          <div className="text-left">
            <p className="text-white font-medium text-sm">Roshan Pradhan</p>
            <p className="text-white/50 text-xs tracking-wide">Founder, Red Panda Outpost</p>
          </div>
        </div>
      </div> */}
    </section>
  );
}
