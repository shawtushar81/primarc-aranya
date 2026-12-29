import Image from "next/image";

interface ArtisticImpressionProps {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
}

export function ArtisticImpression({
  src,
  alt,
  caption,
  aspectClass = "aspect-[16/9]",
  priority = false,
}: ArtisticImpressionProps) {
  return (
    <figure className="group">
      <div className={`relative w-full overflow-hidden border hairline-gold bg-forest-deep ${aspectClass}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1200px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 left-3 border border-champagne/50 bg-forest-deep/85 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-champagne-light backdrop-blur-sm">
          Artistic Impression
        </span>
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-charcoal-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
