import { Product } from '@shared/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ShoppingBag } from 'lucide-react';
import { useCartActions } from '@/hooks/use-cart-store';
import { Link } from 'react-router-dom';
interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartActions();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation when clicking the button
    e.stopPropagation();
    addItem(product);
  };
  return (
    <Link to={`/products/${product.id}`} className="outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg">
      <Card className="overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 h-full">
        <CardHeader className="p-0 border-b">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow flex flex-col">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <h3 className="font-semibold text-lg flex-grow mt-1">{product.name}</h3>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span>{product.rating}</span>
            <span>({product.reviewCount} reviews)</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
          <p className="text-2xl font-bold text-foreground">${product.price.toFixed(2)}</p>
          <Button size="icon" className="bg-blue-600 hover:bg-blue-700" onClick={handleAddToCart}>
            <ShoppingBag className="h-5 w-5" />
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}