import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api-client';
import { Product } from '@shared/types';
// Fetches all products
export function useProducts() {
  return useQuery<Product[], Error>({
    queryKey: ['products'],
    queryFn: () => api('/api/products'),
  });
}
// Fetches a single product by its ID
export function useProduct(productId: string | undefined) {
  return useQuery<Product, Error>({
    queryKey: ['product', productId],
    queryFn: () => api(`/api/products/${productId}`),
    enabled: !!productId, // Only run the query if productId is not undefined
  });
}