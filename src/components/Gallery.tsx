
import { useState } from 'react';
import { ArrowRight, X, ZoomIn } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const galleryImages = [
  {
    src: '/images/pandanew.webp',
    alt: 'Two red pandas in bamboo foliage',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: '/images/gallery4.webp',
    alt: 'Red pandas enjoying their natural forest habitat',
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
    src: '/images/gallery5.webp',
    alt: 'Cozy snowy cabin with warm lighting',
    span: '',
  },
  {
    src: '/images/fire.webp',
    alt: 'Snow-capped Himalayan peak at dawn',
    span: '',
  },
  {
    src: '/images/gallery1.webp',
    alt: 'A beautiful glimpse of wildlife in the Eastern Himalayas',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    src: '/images/gallery2.webp',
    alt: 'The enchanting landscapes of the Singalila mountain range',
    span: '',
  },
  {
    src: '/images/gallery3.webp',
    alt: 'Discovering the rich natural beauty of the Himalayan forests',
    span: '',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const { ref, inView } = useInView();

  return (
    <section
      id="gallery"
      className="pb-24 md:pb-32 bg-stone-bg"
    >
      {/* Banner */}
      <section
        className="relative aspect-[1725/717] w-full overflow-hidden bg-fixed bg-[length:100%_auto] bg-[position:center_56px] bg-no-repeat md:bg-[position:center_70px] "
        style={{
          backgroundImage: "url('/images/banner1.webp')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
      </section>

      <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-20">

        {/* Heading */}
        <div
          ref={ref}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 motion-reduce:transition-none ${
            inView
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="text-rust-500 text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Gallery
          </p>

          <h2 className="font-serif text-4xl md:text-5xl text-stone-dark leading-tight mb-6 font-medium">
            Moments from the forest
          </h2>

          <div className="w-16 h-px bg-rust-400 mx-auto" />
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4">

          {galleryImages.map((img, idx) => (
            <div
              key={img.src}
              className={`img-zoom rounded-sm overflow-hidden shadow-md group relative cursor-pointer ${img.span}`}
              onClick={() => setLightbox(idx)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'low'}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-stone-dark/0 group-hover:bg-stone-dark/30 transition-colors duration-300 flex items-center justify-center">
                <ZoomIn
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  size={28}
                />
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Explore Gallery Button */}
      <div className="mt-12 text-center">
        <a
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-md bg-rust-500 px-8 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-rust-600 hover:shadow-lg"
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
            aria-label="Close image"
          >
            <X size={32} />
          </button>

          <img
            src={galleryImages[lightbox].src}
            alt={galleryImages[lightbox].alt}
            decoding="async"
            className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}
