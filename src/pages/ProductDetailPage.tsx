import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingBag, Plus, Minus } from 'lucide-react';
import { AppHeader } from "@/components/AppHeader";
import { AppFooter } from "@/components/AppFooter";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from '@/components/ui/skeleton';
import { Toaster } from "@/components/ui/sonner";
import { useProduct, useProducts } from '@/hooks/use-products';
import { useCartActions } from '@/hooks/use-cart-store';
import { ProductCard } from '@/components/ProductCard';

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const { data: product, isLoading, isError, error } = useProduct(productId);
  const { addItem } = useCartActions();
  const { data: allProducts } = useProducts();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  if (isLoading || !allProducts) {
    return <ProductDetailLoadingSkeleton />;
  }
  if (isError || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <AppHeader />
        <main className="flex-1 flex items-center justify-center text-center">
          <div>
            <h1 className="text-4xl font-bold">Product Not Found</h1>
            <p className="text-muted-foreground mt-2">{error?.message || "We couldn't find the product you're looking for."}</p>
            <Button asChild className="mt-6">
              <a href="/">Go Back Home</a>
            </Button>
          </div>
        </main>
        <AppFooter />
      </div>
    );
  }
  const handleAddToCart = async () => {
    if (product) {
      for (let i = 0; i < quantity; i++) {
        await addItem(product);
      }
    }
  };
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <AppHeader />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-16">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
              {/* Product Image */}
              <div className="aspect-square rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
              </div>
              {/* Product Details */}
              <div className="flex flex-col justify-center">
                <span className="text-sm font-medium text-blue-600">{product.brand}</span>
                <h1 className="text-3xl md:text-4xl font-bold mt-1">{product.name}</h1>
                <div className="flex items-center gap-4 mt-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{product.rating} ({product.reviewCount} reviews)</span>
                </div>
                <p className="text-3xl font-bold mt-4">${product.price.toFixed(2)}</p>
                <Separator className="my-6" />
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                {/* Color Selector */}
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-foreground">Color</h3>
                  <div className="flex items-center gap-3 mt-2">
                    {product.colors.map(color => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`h-8 w-8 rounded-full border-2 transition-transform transform hover:scale-110 ${selectedColor === color ? 'ring-2 ring-offset-2 ring-blue-500' : 'border-muted'}`}
                        style={{ backgroundColor: color }}
                        aria-label={`Color ${color}`}
                      />
                    ))}
                  </div>
                </div>
                {/* Quantity & Add to Cart */}
                <div className="flex items-center gap-4 mt-8">
                  <div className="flex items-center border rounded-md">
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button size="lg" className="flex-1 bg-blue-600 hover:bg-blue-700" onClick={handleAddToCart}>
                    <ShoppingBag className="mr-2 h-5 w-5" /> Add to Cart
                  </Button>
                </div>
              </div>
            </div>
            {/* Related Products */}
            <div className="mt-16 md:mt-24">
              <h2 className="text-2xl font-bold">You Might Also Like</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
                {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          </div>
        </div>
      </main>
      <AppFooter />
      <Toaster richColors position="top-right" />
    </div>
  );
}
function ProductDetailLoadingSkeleton() {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-16">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
              <Skeleton className="aspect-square rounded-lg" />
              <div className="space-y-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-10 w-32" />
                <Separator className="my-6" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="pt-4 space-y-2">
                  <Skeleton className="h-5 w-16" />
                  <div className="flex gap-3">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                  </div>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <Skeleton className="h-12 w-32" />
                  <Skeleton className="h-12 flex-1" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}