import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useCartStore } from './hooks/use-cart-store';
// Select the action outside the component to ensure it's a stable reference
const initCartAction = () => useCartStore.getState().initCart();
export function App() {
  useEffect(() => {
    initCartAction();
  }, []); // Empty dependency array ensures this runs only once on mount
  return <Outlet />;
}