import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="h-full flex flex-col overflow-hidden transition-transform transform hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="p-0">
        <Link href={`/products/${product.slug}`}>
          <div className="relative aspect-square w-full">
            <Image
              src={product.image.imageUrl}
              alt={product.image.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={product.image.imageHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-base font-headline">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-1">{product.model}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="ghost" size="sm" className="w-full justify-start text-primary">
          <Link href={`/products/${product.slug}`}>
            Ver Detalles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
