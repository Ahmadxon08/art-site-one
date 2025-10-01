import toast from "react-hot-toast";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      cartItems: [],
      likedItems: [],

      addToCart: (item) =>
        set((state) => {
          const existing = state.cartItems.find((i) => i.id === item.id);
          if (existing) {
            return {
              cartItems: state.cartItems.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          toast.success("Added to cart", { position: "top-right" });

          return { cartItems: [...state.cartItems, { ...item, quantity: 1 }] };
        }),

      removeFromCart: (cardId) =>
        set((state) => {
          const updated = state.cartItems.filter((item) => item.id !== cardId);

          toast.error("Removed from cart ", {
            position: "top-right",
          });

          return { cartItems: updated };
        }),
      incrementQuantity: (id) =>
        set((state) => ({
          cartItems: state.cartItems.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),
      decrementQuantity: (id) =>
        set((state) => {
          const updatedCart = state.cartItems
            .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0);
          return { cartItems: updatedCart };
        }),

      toggleLike: (card) =>
        set((state) => {
          const exists = state.likedItems.find((item) => item.id === card.id);

          if (exists) {
            toast.error("Removed from liked ", { position: "top-right" });
            return {
              likedItems: state.likedItems.filter(
                (item) => item.id !== card.id
              ),
            };
          } else {
            toast.success("Added to liked ", { position: "top-right" });
            return {
              likedItems: [...state.likedItems, card],
            };
          }
        }),

      removeFromLike: (cardId) =>
        set((state) => ({
          likedItems: state.likedItems.filter((item) => item.id !== cardId),
        })),

      getCurrentState: () => {
        return {
          cartItems: get().cartItems,
          likedItems: get().likedItems,
        };
      },
    }),

    {
      name: "cart-liked-storage",
    }
  )
);

export default useCartStore;
