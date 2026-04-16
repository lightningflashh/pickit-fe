import { create } from "zustand";

const useCartStore = create((set: any) => ({
  cart: [],

  addToCart: (product: any) =>
    set((state: any) => {
      const existingIndex = state.cart.findIndex(
        (p: any) =>
          p.id === product.id &&
          p.selectedSize === product.selectedSize &&
          p.selectedColor === product.selectedColor
      );

      if (existingIndex !== -1) {
        const updatedCart = [...state.cart];

        updatedCart[existingIndex].quantity += product.quantity || 1;

        return { cart: updatedCart };
      }

      return {
        cart: [
          ...state.cart,
          {
            ...product,
            quantity: product.quantity || 1,
          },
        ],
      };
    }),

  removeFromCart: (product: any) =>
    set((state: any) => ({
      cart: state.cart.filter(
        (p: any) =>
          !(
            p.id === product.id &&
            p.selectedSize === product.selectedSize &&
            p.selectedColor === product.selectedColor
          )
      ),
    })),

  clearCart: () => set({ cart: [] }),
}));

export default useCartStore;