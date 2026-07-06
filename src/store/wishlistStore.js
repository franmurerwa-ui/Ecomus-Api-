import { create } from 'zustand';

const WISHLIST_KEY = 'ecomus_wishlist';

const loadWishlist = () => {
  try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; }
  catch { return []; }
};

const useWishlistStore = create((set, get) => ({
  items: loadWishlist(),

  toggle: (product) => {
    const items = get().items;
    const exists = items.some((i) => i.id === product.id);
    const next = exists
      ? items.filter((i) => i.id !== product.id)
      : [...items, product];
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
    set({ items: next });
  },

  isWishlisted: (id) => get().items.some((i) => i.id === id),
}));

export default useWishlistStore;
