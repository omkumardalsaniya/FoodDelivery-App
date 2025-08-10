import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@shared/schema';

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  addItem: (item: CartItem, restaurantId: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTax: () => number;
  getDeliveryFee: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      restaurantId: null,
      
      addItem: (item: CartItem, restaurantId: string) => {
        const { items, restaurantId: currentRestaurantId } = get();
        
        // If adding from different restaurant, clear cart
        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          set({ items: [item], restaurantId });
          return;
        }
        
        const existingItem = items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
          set({
            items: items.map(cartItem =>
              cartItem.id === item.id
                ? { ...cartItem, quantity: cartItem.quantity + 1 }
                : cartItem
            ),
            restaurantId,
          });
        } else {
          set({
            items: [...items, { ...item, quantity: 1 }],
            restaurantId,
          });
        }
      },
      
      removeItem: (itemId: string) => {
        const { items } = get();
        const updatedItems = items.filter(item => item.id !== itemId);
        set({
          items: updatedItems,
          restaurantId: updatedItems.length === 0 ? null : get().restaurantId,
        });
      },
      
      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        
        set({
          items: get().items.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => {
        set({ items: [], restaurantId: null });
      },
      
      getSubtotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      getTax: () => {
        return get().getSubtotal() * 0.08; // 8% tax
      },
      
      getDeliveryFee: () => {
        return get().getSubtotal() > 30 ? 0 : 2.99;
      },
      
      getTotal: () => {
        return get().getSubtotal() + get().getTax() + get().getDeliveryFee();
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
