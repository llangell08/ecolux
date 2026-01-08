import Image from 'next/image';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

type HeroSectionProps = {
  image?: ImagePlaceholder;
  title: string;
  subtitle: string;
};

export function HeroSection({ image, title, subtitle }: HeroSectionProps) {
  return (
    <section className="relative w-full h-64 md:h-80 overflow-hidden rounded-lg">
      {image && (
        <Image
          src={image.imageUrl}
          alt={image.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-primary-foreground p-4">
        <h2 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">{title}</h2>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">{subtitle}</p>
      </div>
    </section>
  );
}
