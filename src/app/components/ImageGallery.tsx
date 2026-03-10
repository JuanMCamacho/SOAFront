interface ImageGalleryProps {
  images: string[];
  countryName: string;
}

export default function ImageGallery({ images, countryName }: ImageGalleryProps) {
  if (!images.length) return null;

  return (
    <div className="fade-in-up" style={{ animationDelay: '0.1s' }}>
      {/* Section label */}
      <div className="flex items-center gap-3 mb-4">
        <span
          className="block h-px flex-1"
          style={{ backgroundColor: 'var(--hex-border)' }}
        />
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: 'var(--hex-gold)' }}
        >
          Gallery
        </span>
        <span
          className="block h-px flex-1"
          style={{ backgroundColor: 'var(--hex-border)' }}
        />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {images.map((src, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-xl group cursor-zoom-in"
            style={{ aspectRatio: '4/3' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`${countryName} photo ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ backgroundColor: 'var(--hex-gold-subtle)' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
