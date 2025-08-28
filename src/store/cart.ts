import { create } from "zustand";

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string;
};

//mengambil semua property pada CartItem kecuali "quantity"
type AddToCartItem = Omit<CartItem, "quantity">;

interface CartState {
  items: CartItem[];
  addToCart: (newItem: AddToCartItem) => void;
  clearCart: () => void;
}

//currying
export const useCartStore = create<CartState>()((set) => ({
  items: [],
  addToCart: (newItem) => {
    set((currentState) => {
      //State = immutable -> gabole value-nya diubah secara langsung
      const duplicateItems = [...currentState.items]; //duplikat isi items ke array baru

      const existingItemIndex = duplicateItems.findIndex(
        (item) => item.productId === newItem.productId,
      );

      // Kalau item belum ada di cart
      if (existingItemIndex === -1) {
        duplicateItems.push({
          productId: newItem.productId,
          name: newItem.name,
          imageUrl: newItem.imageUrl,
          price: newItem.price,
          quantity: 1,
        });
      } else {
        const itemToUpdate = duplicateItems[existingItemIndex];

        if (!itemToUpdate)
          return {
            ...currentState,
          };

        itemToUpdate.quantity += 1;
      }

      return {
        ...currentState,
        items: duplicateItems,
      };
    });
  },
  clearCart: () => {
    set((currentState) => {
      return {
        ...currentState,
        items: [],
      };
    });
  },
}));
