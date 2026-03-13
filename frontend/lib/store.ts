import { create } from 'zustand';
import { CandidateDTO } from './types';

interface CartStore {
  items: CandidateDTO[];
  addItem: (item: CandidateDTO) => void;
  removeItem: (id: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items.filter(i => i.id !== item.id), item] })),
  removeItem: (id) => set((s) => ({ items: s.items.filter(i => i.id !== id) })),
  clear: () => set({ items: [] }),
}));
