'use client';

import { useState } from 'react';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { ProductTable } from './product-table';
import { ProductDialog } from './product-dialog';

export function ProductDashboard({ initialProducts }: { initialProducts: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsDialogOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsDialogOpen(true);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    // Here you would also call a function to delete the product from Firestore
  };

  const handleSaveProduct = (productData: Product) => {
    if (selectedProduct) {
      // Update existing product
      setProducts(products.map((p) => (p.id === productData.id ? productData : p)));
    } else {
      // Add new product
      const newProduct = { ...productData, id: (products.length + 1).toString() };
      setProducts([...products, newProduct]);
    }
    // Here you would also call a function to save/update the product in Firestore
  };

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={handleAddProduct}>
          <PlusCircle className="mr-2" />
          Añadir Producto
        </Button>
      </div>

      <ProductTable
        products={products}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
      />

      <ProductDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveProduct}
        product={selectedProduct}
      />
    </div>
  );
}
