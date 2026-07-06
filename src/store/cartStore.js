import { create } from 'zustand';
import * as cartService from '../api/cartService';
import useAuthStore from './authStore';

const LOCAL_CART_KEY = 'ecomus_local_cart';

const loadLocalCart = () => {
  try { return JSON.parse(localStorage.getItem(LOCAL_CART_KEY)) || []; }
  catch { return []; }
};

const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,
  isLoading: false,
  error: null,

  // Computed
  get itemCount() { return get().items.reduce((s, i) => s + (i.quantity || 1), 0); },
  get total() {
    return get().items.reduce((s, i) => {
      const price = i.variant?.price ?? i.product?.price ?? i.price ?? 0;
      return s + price * (i.quantity || 1);
    }, 0);
  },

  openCart:  () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart:() => set((s) => ({ isOpen: !s.isOpen })),

  fetchCart: async () => {
    const isAuth = !!localStorage.getItem('ecomus_token');
    if (!isAuth) {
      set({ items: loadLocalCart() });
      return;
    }
    set({ isLoading: true, error: null });
    try {
      const data = await cartService.getCart();
      const items = data.data?.items || data.data?.cart?.items || data.items || [];
      set({ items, isLoading: false });
    } catch (err) {
      set({ isLoading: false, error: err.response?.data?.message || 'Failed to load cart' });
    }
  },

  addItem: async (productId, variantId, quantity = 1, localProduct = null) => {
    const isAuth = !!localStorage.getItem('ecomus_token');
    // API requires variantId — fall back to first variant if not provided
    const resolvedVariantId = variantId || localProduct?.variants?.[0]?.id || null;
    if (!isAuth) {
      const localCart = loadLocalCart();
      const key = resolvedVariantId ? `${productId}_${resolvedVariantId}` : productId;
      const existing = localCart.find((i) => i._key === key);
      if (existing) { existing.quantity = (existing.quantity || 1) + quantity; }
      else { localCart.push({ _key: key, productId, variantId: resolvedVariantId, quantity, product: localProduct }); }
      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(localCart));
      set({ items: localCart });
      return { success: true };
    }
    if (!resolvedVariantId) {
      return { success: false, message: 'Please select a product variant' };
    }
    set({ isLoading: true });
    try {
      await cartService.addCartItem(productId, resolvedVariantId, quantity);
      await get().fetchCart();
      return { success: true };
    } catch (err) {
      set({ isLoading: false });
      return { success: false, message: err.response?.data?.message || 'Failed to add item' };
    }
  },

  updateItem: async (itemId, quantity) => {
    const isAuth = !!localStorage.getItem('ecomus_token');
    if (!isAuth) {
      const localCart = loadLocalCart().map((i) =>
        (i.id || i._key) === itemId ? { ...i, quantity } : i
      );
      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(localCart));
      set({ items: localCart });
      return;
    }
    try {
      await cartService.updateCartItem(itemId, quantity);
      await get().fetchCart();
    } catch (err) {
      console.error('Update cart item failed:', err);
    }
  },

  removeItem: async (itemId) => {
    const isAuth = !!localStorage.getItem('ecomus_token');
    if (!isAuth) {
      const localCart = loadLocalCart().filter((i) => (i.id || i._key) !== itemId);
      localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(localCart));
      set({ items: localCart });
      return;
    }
    try {
      await cartService.removeCartItem(itemId);
      await get().fetchCart();
    } catch (err) {
      console.error('Remove cart item failed:', err);
    }
  },

  clearCart: async () => {
    const isAuth = !!localStorage.getItem('ecomus_token');
    if (!isAuth) {
      localStorage.removeItem(LOCAL_CART_KEY);
      set({ items: [] });
      return;
    }
    try {
      await cartService.clearCart();
      set({ items: [] });
    } catch (err) {
      console.error('Clear cart failed:', err);
    }
  },
}));

export default useCartStore;
