import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface TenantCart {
  productIds: string[];
}

interface CartState {
  tenantCarts: Record<string, TenantCart>;
  addProduct: (tenantSlug: string, productId: string) => void;
  removeProduct: (tenantSlug: string, productId: string) => void;
  toggleProduct: (tenantSlug: string, productId: string) => void;
  cleanCart: (tenantSlug: string) => void;
  cleanAllCarts: () => void;
  getCartByTenant: (tenantSlug: string) => string[];
}

const EMPTY_ARRAY: string[] = []; // stable empty array (no new reference each render)

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      tenantCarts: {},

      addProduct: (tenantSlug, productId) =>
        set((state) => {
          const existing = state.tenantCarts[tenantSlug]?.productIds || [];
          if (existing.includes(productId)) return state; // prevent duplicates

          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: {
                productIds: [...existing, productId],
              },
            },
          };
        }),

      removeProduct: (tenantSlug, productId) =>
        set((state) => {
          const existing = state.tenantCarts[tenantSlug]?.productIds || [];

          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: {
                productIds: existing.filter((id) => id !== productId),
              },
            },
          };
        }),

      toggleProduct: (tenantSlug, productId) =>
        set((state) => {
          const existing = state.tenantCarts[tenantSlug]?.productIds || [];
          const isInCart = existing.includes(productId);

          return {
            tenantCarts: {
              ...state.tenantCarts,
              [tenantSlug]: {
                productIds: isInCart
                  ? existing.filter((id) => id !== productId) // remove
                  : [...existing, productId], // add
              },
            },
          };
        }),

      cleanCart: (tenantSlug) =>
        set((state) => ({
          tenantCarts: {
            ...state.tenantCarts,
            [tenantSlug]: { productIds: [] },
          },
        })),

      cleanAllCarts: () =>
        set({
          tenantCarts: {},
        }),

      getCartByTenant: (tenantSlug) =>
        get().tenantCarts[tenantSlug]?.productIds ?? EMPTY_ARRAY,
    }),
    {
      name: "auriya-cart", // localStorage key
      storage: createJSONStorage(() => localStorage),
    }
  )
);
