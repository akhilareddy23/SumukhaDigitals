import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [],
  isDrawerOpen: false,
  currentUserId: null,

  // Initialize cart for a specific user or guest
  initializeCart: (userId = null) => {
    const storageKey = userId ? `cart_${userId}` : 'cart_guest';
    const savedItems = JSON.parse(localStorage.getItem(storageKey)) || [];
    set({ items: savedItems, currentUserId: userId });
  },

  addItem: (product, quantity = 1, selectedVariants = []) => {
    const { items, currentUserId } = get();
    const storageKey = currentUserId ? `cart_${currentUserId}` : 'cart_guest';
    
    const existingItemIndex = items.findIndex(
      (item) => 
        item.id === product._id && 
        JSON.stringify(item.selectedVariants) === JSON.stringify(selectedVariants)
    );

    let newItems;
    if (existingItemIndex > -1) {
      newItems = [...items];
      newItems[existingItemIndex].quantity += quantity;
    } else {
      newItems = [
        ...items,
        {
          id: product._id,
          name: product.name,
          price: product.price,
          image: product.images[0]?.url,
          quantity,
          selectedVariants,
          product, // Full product data for reference
        },
      ];
    }

    set({ items: newItems, isDrawerOpen: true });
    localStorage.setItem(storageKey, JSON.stringify(newItems));
  },

  removeItem: (id, variants) => {
    const { items, currentUserId } = get();
    const storageKey = currentUserId ? `cart_${currentUserId}` : 'cart_guest';
    
    const newItems = items.filter(
      (item) => !(item.id === id && JSON.stringify(item.selectedVariants) === JSON.stringify(variants))
    );
    set({ items: newItems });
    localStorage.setItem(storageKey, JSON.stringify(newItems));
  },

  updateQuantity: (id, variants, quantity) => {
    if (quantity < 1) return;
    const { items, currentUserId } = get();
    const storageKey = currentUserId ? `cart_${currentUserId}` : 'cart_guest';

    const newItems = items.map((item) =>
      item.id === id && JSON.stringify(item.selectedVariants) === JSON.stringify(variants)
        ? { ...item, quantity }
        : item
    );
    set({ items: newItems });
    localStorage.setItem(storageKey, JSON.stringify(newItems));
  },

  clearCart: () => {
    const { currentUserId } = get();
    const storageKey = currentUserId ? `cart_${currentUserId}` : 'cart_guest';
    
    set({ items: [] });
    localStorage.removeItem(storageKey);
  },

  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
  
  getCartTotal: () => {
    return get().items.reduce((total, item) => {
      const variantAddon = item.selectedVariants?.reduce((sum, v) => sum + (v.priceModifier || 0), 0) || 0;
      return total + (item.price + variantAddon) * item.quantity;
    }, 0);
  },
  
  getItemCount: () => get().items.reduce((total, item) => total + item.quantity, 0),
}));

export default useCartStore;
