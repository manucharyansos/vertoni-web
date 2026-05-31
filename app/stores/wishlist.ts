import { defineStore } from "pinia";

export type WishlistItem = {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  price: string | number | null;
  category?: string | null;
};

const STORAGE_KEY = "vertoni-wishlist";

const normalizeItem = (item: any): WishlistItem | null => {
  if (!item) return null;
  const id = Number(item.id);
  if (!Number.isFinite(id) || !item.name || !item.slug) return null;

  return {
    id,
    name: String(item.name),
    slug: String(item.slug),
    image: typeof item.image === "string" ? item.image : null,
    price: item.price ?? null,
    category: typeof item.category === "string" ? item.category : null,
  };
};

export const useWishlistStore = defineStore("wishlist", {
  state: () => ({
    items: [] as WishlistItem[],
    initialized: false,
  }),

  getters: {
    count: (state): number => state.items.length,
    has:
      (state) =>
      (id: number): boolean =>
        state.items.some((item) => item.id === id),
  },

  actions: {
    init() {
      if (!import.meta.client || this.initialized) return;

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        this.items = Array.isArray(parsed)
          ? parsed
              .map(normalizeItem)
              .filter((item): item is WishlistItem => Boolean(item))
          : [];
      } catch {
        this.items = [];
      }

      this.initialized = true;
      this.persist();
    },

    persist() {
      if (!import.meta.client) return;
      if (!this.items.length) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    },

    toggle(item: WishlistItem) {
      this.init();
      const safeItem = normalizeItem(item);
      if (!safeItem) return;

      if (this.has(safeItem.id)) {
        this.items = this.items.filter((entry) => entry.id !== safeItem.id);
      } else {
        this.items.unshift(safeItem);
      }

      this.persist();
    },

    remove(id: number) {
      this.init();
      this.items = this.items.filter((entry) => entry.id !== id);
      this.persist();
    },

    clear() {
      this.items = [];
      this.persist();
    },
  },
});
