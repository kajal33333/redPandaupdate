import { useState } from 'react';
import { ArrowRight, X, ZoomIn } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/30395789/pexels-photo-30395789.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900',
    alt: 'Two red pandas in bamboo foliage',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/32132398/pexels-photo-32132398.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Himalayan mountains at sunrise in Nepal',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/35169178/pexels-photo-35169178.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Blooming pink rhododendrons',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/146080/pexels-photo-146080.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Two red pandas embracing on a branch',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/12633927/pexels-photo-12633927.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Lush green hills enveloped in mist',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/34296800/pexels-photo-34296800.jpeg?auto=compress&cs=tinysrgb&w=1200&h=600',
    alt: 'Red panda surrounded by bamboo',
    span: 'lg:col-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/30603317/pexels-photo-30603317.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Cozy snowy cabin with warm lighting',
    span: '',
  },
  {
    src: 'https://images.pexels.com/photos/29228171/pexels-photo-29228171.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
    alt: 'Snow-capped Himalayan peak at dawn',
    span: '',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="gallery" className="py-24 md:py-32 bg-stone-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">Gallery</p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            Moments from the forest
          </h2>
          <div className="w-16 h-px bg-rust-400 mx-auto" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4">
          {galleryImages.map((img, idx) => (
            <div
              key={img.src}
              className={`img-zoom rounded-sm overflow-hidden shadow-md group relative cursor-pointer ${img.span}`}
              onClick={() => setLightbox(idx)}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-stone-dark/0 group-hover:bg-stone-dark/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={28} />
              </div>
            </div>
          ))}
        </div>
      </div>

{/* Book Now Button */}
<div className="mt-12 text-center">
  <a
    href="/contact"
    className="inline-flex items-center gap-2 rounded-md bg-forest-700 px-8 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-forest-800 hover:shadow-lg"
  >
    Explore Gallery
    <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
  </a>
  
</div>
      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-stone-dark/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}
