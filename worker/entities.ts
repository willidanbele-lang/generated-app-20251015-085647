/**
 * Defines the Product entity for storage in a Durable Object.
 */
import { IndexedEntity, Entity } from "./core-utils";
import type { Product, CartItem } from "@shared/types";
import { PRODUCTS } from "@shared/mock-data";
// PRODUCT ENTITY: one DO instance per product
export class ProductEntity extends IndexedEntity<Product> {
  static readonly entityName = "product";
  static readonly indexName = "products_v3";
  // This is a placeholder; the actual state will be the product data.
  static readonly initialState: Product = {
    id: '',
    name: '',
    brand: 'Breville', // Default value
    category: 'Kitchen', // Default value
    price: 0,
    imageUrl: '',
    rating: 0,
    reviewCount: 0,
    colors: [],
    description: ''
  };
  static seedData = PRODUCTS;
}
// CART ENTITY: one DO instance per user session
interface CartState {
  items: CartItem[];
}
export class CartEntity extends Entity<CartState> {
  static readonly entityName = "cart";
  static readonly initialState: CartState = {
    items: [],
  };
  // Helper methods for cart manipulation
  async getItems(): Promise<CartItem[]> {
    const state = await this.getState();
    return state.items;
  }
  async addItem(product: Product): Promise<CartState> {
    return this.mutate(state => {
      const existingItemIndex = state.items.findIndex(item => item.id === product.id);
      if (existingItemIndex > -1) {
        const newItems = [...state.items];
        newItems[existingItemIndex].quantity += 1;
        return { items: newItems };
      } else {
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }
    });
  }
  async updateItemQuantity(productId: string, quantity: number): Promise<CartState> {
    return this.mutate(state => {
      if (quantity <= 0) {
        return { items: state.items.filter(item => item.id !== productId) };
      }
      return {
        items: state.items.map(item =>
          item.id === productId ? { ...item, quantity } : item
        ),
      };
    });
  }
  async removeItem(productId: string): Promise<CartState> {
    return this.mutate(state => ({
      items: state.items.filter(item => item.id !== productId),
    }));
  }
  async clearCart(): Promise<CartState> {
    return this.mutate(() => ({ items: [] }));
  }
}