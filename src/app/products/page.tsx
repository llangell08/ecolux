import { ProductGrid } from '@/components/product-grid';
import { products, categories } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default function ProductsPage({
  searchParams,
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}) {
  const categoryParam = searchParams?.category;
  
  const filteredProducts = categoryParam
    ? products.filter((p) => p.category === categoryParam)
    : products;

  const currentCategory = categories.find(c => new URLSearchParams(c.href.split('?')[1]).get('category') === categoryParam);
  const pageTitle = currentCategory ? currentCategory.name : 'Todos los Productos';
  const pageDescription = currentCategory ? `Explora nuestra selección de ${currentCategory.name.toLowerCase()}` : 'Explora todas nuestras soluciones de iluminación';

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">{pageTitle}</h1>
        <p className="text-muted-foreground mt-2">{pageDescription}</p>
      </div>
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
