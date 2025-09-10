import { useCartStore } from "../store/use-cart-store";

export const useCart = (tenantSlug: string) => {
  const productIds = useCartStore((state) =>
    state.getCartByTenant(tenantSlug)
  );

  const addProduct = useCartStore((state) => state.addProduct);
  const removeProduct = useCartStore((state) => state.removeProduct);
  const cleanCart = useCartStore((state) => state.cleanCart);
  const cleanAllCarts = useCartStore((state) => state.cleanAllCarts);

  const toggleProduct = (productId: string) => {
    if (productIds.includes(productId)) {
      removeProduct(tenantSlug, productId);
    } else {
      addProduct(tenantSlug, productId);
    }
  };

  return {
    productIds,
    addProduct: (productId: string) => addProduct(tenantSlug, productId),
    removeProduct: (productId: string) => removeProduct(tenantSlug, productId),
    cleanCart: () => cleanCart(tenantSlug),
    cleanAllCarts,
    toggleProduct,
    isProductInCart: (productId: string) => productIds.includes(productId),
    totalItems: productIds.length,
  };
};
