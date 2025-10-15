import { create } from 'zustand';
import { CartItem, Product } from '@shared/types';
import { toast } from 'sonner';
import { api } from '@/lib/api-client';
import { useSessionStore } from './use-session';
import { useCallback } from 'react';
interface CartState {
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
  initCart: () => Promise<void>;
  addItem: (product: Product) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  setItems: (items: CartItem[]) => void;
}
export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isLoading: true,
  error: null,
  setItems: (items) => set({ items }),
  initCart: async () => {
    const sessionId = useSessionStore.getState().sessionId;
    set({ isLoading: true, error: null });
    try {
      const items = await api<CartItem[]>(`/api/cart/${sessionId}`);
      set({ items, isLoading: false });
    } catch (error) {
      console.error("Failed to initialize cart:", error);
      set({ error: 'Failed to load cart.', isLoading: false });
      toast.error("Could not load your shopping cart.");
    }
  },
  addItem: async (product) => {
    const sessionId = useSessionStore.getState().sessionId;
    const originalItems = get().items;
    // Optimistic update
    const existingItem = originalItems.find(item => item.id === product.id);
    let optimisticItems: CartItem[];
    if (existingItem) {
      optimisticItems = originalItems.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      optimisticItems = [...originalItems, { ...product, quantity: 1 }];
    }
    set({ items: optimisticItems });
    toast.success(`${product.name} added to cart.`);
    try {
      const updatedItems = await api<CartItem[]>(`/api/cart/${sessionId}`, {
        method: 'POST',
        body: JSON.stringify(product),
      });
      // Set state from server response as the source of truth
      set({ items: updatedItems });
    } catch (error) {
      console.error("Failed to add item:", error);
      // Revert optimistic update on failure
      set({ items: originalItems }); 
      toast.error(`Failed to add ${product.name} to cart.`);
    }
  },
  updateQuantity: async (productId, quantity) => {
    const sessionId = useSessionStore.getState().sessionId;
    const originalItems = [...get().items];
    const optimisticItems = originalItems
      .map(item => item.id === productId ? { ...item, quantity } : item)
      .filter(item => item.quantity > 0);
    set({ items: optimisticItems });
    try {
      const updatedItems = await api<CartItem[]>(`/api/cart/${sessionId}/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      });
      set({ items: updatedItems });
    } catch (error) {
      console.error("Failed to update quantity:", error);
      set({ items: originalItems }); // Revert on failure
      toast.error("Failed to update item quantity.");
    }
  },
  removeItem: async (productId) => {
    const sessionId = useSessionStore.getState().sessionId;
    const originalItems = [...get().items];
    const itemToRemove = originalItems.find(item => item.id === productId);
    set({ items: originalItems.filter(item => item.id !== productId) });
    if (itemToRemove) {
      toast.error(`${itemToRemove.name} removed from cart.`);
    }
    try {
      const updatedItems = await api<CartItem[]>(`/api/cart/${sessionId}/${productId}`, {
        method: 'DELETE',
      });
      set({ items: updatedItems });
    } catch (error) {
      console.error("Failed to remove item:", error);
      set({ items: originalItems }); // Revert on failure
      toast.error("Failed to remove item from cart.");
    }
  },
  clearCart: async () => {
    const sessionId = useSessionStore.getState().sessionId;
    const originalItems = [...get().items];
    set({ items: [] });
    toast.info('Cart cleared.');
    try {
      const updatedItems = await api<CartItem[]>(`/api/cart/${sessionId}`, {
        method: 'DELETE',
      });
      set({ items: updatedItems });
    } catch (error) {
      console.error("Failed to clear cart:", error);
      set({ items: originalItems }); // Revert on failure
      toast.error("Failed to clear cart on server.");
    }
  },
}));
// Helper hook to get memoized actions
export const useCartActions = () => {
  const { updateQuantity, addItem, removeItem, clearCart } = useCartStore();
  const incrementQuantity = useCallback((productId: string) => {
    const item = useCartStore.getState().items.find(i => i.id === productId);
    if (item) {
      updateQuantity(productId, item.quantity + 1);
    }
  }, [updateQuantity]);
  const decrementQuantity = useCallback((productId: string) => {
    const item = useCartStore.getState().items.find(i => i.id === productId);
    if (item) {
      updateQuantity(productId, item.quantity - 1);
    }
  }, [updateQuantity]);
  return { 
    addItem: useCallback(addItem, [addItem]), 
    removeItem: useCallback(removeItem, [removeItem]), 
    clearCart: useCallback(clearCart, [clearCart]), 
    incrementQuantity, 
    decrementQuantity 
  };
};