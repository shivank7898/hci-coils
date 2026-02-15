import { addCartItem, clearCartItems, removeCartItem, updateCartItem } from '@/api/mutation';
import { getCart } from '@/api/queries';
import { CartApiItem, CartItem, CartState } from '@/types/cartTypes';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { asyncStorage } from './storage';
import { useUserStore } from './userStore';

const convertApiItemToCartItem = (apiItem: CartApiItem): CartItem => {
  const dimension_formatted = `${Number(apiItem.plength)}/${Number(apiItem.pwidth)}/${Number(apiItem.pheight)}`;

  return {
    id: apiItem.product_id,
    cartItemId: apiItem.id,
    name: apiItem.product_name,
    dimension_formatted,
    description: apiItem.description || '',
    image: apiItem.image_url,
    quantity: apiItem.quantity,
    addedAt: new Date().toISOString(),
  };
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      // Sync cart from API
      syncCart: async () => {
        try {
          const { userData } = useUserStore.getState();
          if (!userData) {
            set({ items: [] });
            return;
          }

          const response = await getCart();
          if (response?.success && response.items) {
            const cartItems = response.items.map(convertApiItemToCartItem);
            set({ items: cartItems });
          }
        } catch (error) {
          // Keep local cart on error
        }
      },

      addItem: async (itemData: {
        id: number;
        name: string;
        dimension_formatted?: string;
        description: string;
        image?: string;
      }) => {
        const { userData } = useUserStore.getState();
        if (!userData) {
          return false;
        }

        if (!itemData.id) {
          return false;
        }

        const items = get().items;
        const existingItem = items.find((item) => item.id === itemData.id);
        const quantityToAdd = existingItem ? existingItem.quantity + 1 : 1;

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === itemData.id
                ? { ...item, quantity: quantityToAdd }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: itemData.id,
                name: itemData.name,
                dimension_formatted: itemData.dimension_formatted,
                description: itemData.description,
                image: itemData.image,
                quantity: 1,
                addedAt: new Date().toISOString(),
              },
            ],
          });
        }

        try {
          const response = await addCartItem({
            product_id: itemData.id,
            quantity: quantityToAdd,
          });

          if (response?.success) {
            await get().syncCart();
            return true;
          } else {
            set({ items });
            return false;
          }
        } catch (error) {
          set({ items });
          return false;
        }
      },

      removeItem: async (productId: number) => {
        const items = get().items;
        const itemToRemove = items.find((item) => item.id === productId);

        if (!itemToRemove) {
          return;
        }

        const { userData } = useUserStore.getState();
        if (!userData || !itemToRemove.cartItemId) {
          set({
            items: items.filter((item) => item.id !== productId),
          });
          return;
        }

        const updatedItems = items.filter((item) => item.id !== productId);
        set({ items: updatedItems });

        try {
          const response = await removeCartItem({
            item_id: itemToRemove.cartItemId,
          });

          if (response?.success) {
            await get().syncCart();
          } else {
            set({ items });
          }
        } catch (error) {
          set({ items });
        }
      },

      updateQuantity: async (productId: number, quantity: number) => {
        if (quantity <= 0) {
          await get().removeItem(productId);
          return;
        }

        const items = get().items;
        const itemToUpdate = items.find((item) => item.id === productId);

        if (!itemToUpdate) {
          return;
        }

        const originalQuantity = itemToUpdate.quantity;
        const { userData } = useUserStore.getState();
        
        if (!userData || !itemToUpdate.cartItemId) {
          set({
            items: items.map((item) =>
              item.id === productId ? { ...item, quantity } : item
            ),
          });
          return;
        }

        const updatedItems = items.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        );
        set({ items: updatedItems });

        try {
          const response = await updateCartItem({
            item_id: itemToUpdate.cartItemId,
            quantity,
          });

          if (response?.success) {
            await get().syncCart();
          } else {
            set({
              items: items.map((item) =>
                item.id === productId ? { ...item, quantity: originalQuantity } : item
              ),
            });
          }
        } catch (error) {
          set({
            items: items.map((item) =>
              item.id === productId ? { ...item, quantity: originalQuantity } : item
            ),
          });
        }
      },

      clearCart: async () => {
        const { userData } = useUserStore.getState();
        
        set({ items: [] });

        if (!userData) {
          return;
        }

        try {
          const response = await clearCartItems();

          if (!response?.success) {
            await get().syncCart();
          }
        } catch (error) {
          await get().syncCart();
        }
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => asyncStorage),
    }
  )
);
