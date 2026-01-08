import { HeroSection } from '@/components/hero-section';
import { ProductGrid } from '@/components/product-grid';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner');

  return (
    <div className="flex flex-col gap-12">
      <HeroSection
        image={heroImage}
        title="Iluminación LED de Alta Eficiencia"
        subtitle="Soluciones sostenibles para industria y hogar"
      />
      
      <section>
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Productos Destacados</h2>
          <p className="text-muted-foreground">Descubra nuestras soluciones de iluminación más populares.</p>
        </div>
        <ProductGrid products={featuredProducts} />
      </section>
    </div>
  );
}
