import React from 'react';
import { ShoppingBag, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/hooks/use-cart-store';
import { CartSheet } from './CartSheet';
export function AppHeader() {
  const items = useCartStore((state) => state.items);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <Zap className="h-7 w-7 text-blue-500" />
              <span className="text-2xl font-bold text-foreground">Elec'trove</span>
            </a>
            <div className="flex items-center gap-4">
              <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                <a href="/products/new" className="text-muted-foreground transition-colors hover:text-foreground">New Arrivals</a>
                <a href="/products/best-sellers" className="text-muted-foreground transition-colors hover:text-foreground">Best Sellers</a>
                <a href="/products/deals" className="text-muted-foreground transition-colors hover:text-foreground">Deals</a>
              </nav>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open shopping cart"
              >
                <ShoppingBag className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>
      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}