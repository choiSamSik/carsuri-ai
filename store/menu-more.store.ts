import { create } from 'zustand';

interface MenuMoreState {
  menuMoreOpen: boolean;
  showMenuMore: () => void;
  closeMenuMore: () => void;
  toggleMenuMore: () => void;
}

const MenuMoreStore = create<MenuMoreState>((set) => ({
  menuMoreOpen: false,
  showMenuMore: () => set({ menuMoreOpen: true }),
  closeMenuMore: () =>
    set({
      menuMoreOpen: false,
    }),
  toggleMenuMore: () => set((state) => ({ menuMoreOpen: !state.menuMoreOpen })),
}));

export default MenuMoreStore;
