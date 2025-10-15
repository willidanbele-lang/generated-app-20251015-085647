import { create } from 'zustand';
import { PRODUCTS } from '@shared/mock-data';
type SortByType = 'price-asc' | 'price-desc' | 'rating-desc' | 'name-asc';
interface FilterState {
  categories: string[];
  brands: string[];
  colors: string[];
  priceRange: [number, number];
  sortBy: SortByType;
  setCategories: (categories: string[]) => void;
  setBrands: (brands: string[]) => void;
  setColors: (colors: string[]) => void;
  setPriceRange: (range: [number, number]) => void;
  setSortBy: (sortBy: SortByType) => void;
  resetFilters: () => void;
}
const MAX_PRICE = Math.ceil(Math.max(...PRODUCTS.map(p => p.price), 0));
const INITIAL_STATE = {
  categories: [],
  brands: [],
  colors: [],
  priceRange: [0, MAX_PRICE] as [number, number],
  sortBy: 'rating-desc' as SortByType,
};
export const useFilterStore = create<FilterState>((set) => ({
  ...INITIAL_STATE,
  setCategories: (categories) => set({ categories }),
  setBrands: (brands) => set({ brands }),
  setColors: (colors) => set({ colors }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setSortBy: (sortBy) => set({ sortBy }),
  resetFilters: () => set(INITIAL_STATE),
}));