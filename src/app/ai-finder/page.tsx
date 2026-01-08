import { AiFinderClient } from '@/components/ai-finder-client';
import { products } from '@/lib/data';

export default function AiFinderPage() {
  const productSpecs = JSON.stringify(
    products.map(p => ({ name: p.name, model: p.model, description: p.description, category: p.category }))
  );

  return (
    <div className="container mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Buscador de Productos con IA</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Describa sus necesidades de iluminación y nuestra IA le recomendará los productos perfectos.
        </p>
      </div>
      <AiFinderClient productSpecs={productSpecs} />
    </div>
  );
}
