import { ProductDashboard } from "@/components/admin/product-dashboard";
import { products } from "@/lib/data";

export default function DashboardPage() {
  // This will be replaced with data from Firestore
  const initialProducts = products;

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">Panel de Administración</h1>
        <p className="text-muted-foreground mt-2">Gestiona los productos de tu tienda.</p>
      </div>
      <ProductDashboard initialProducts={initialProducts} />
    </div>
  );
}
