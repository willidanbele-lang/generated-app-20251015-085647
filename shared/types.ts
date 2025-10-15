export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type Category = 'Kitchen' | 'Cleaning' | 'Personal Care' | 'Coffee & Tea';
export type Brand = 'Breville' | 'KitchenAid' | 'Dyson' | 'Nespresso' | 'Philips' | 'Shark';
export interface Product {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  colors: string[];
  description: string;
}
export interface CartItem extends Product {
  quantity: number;
}