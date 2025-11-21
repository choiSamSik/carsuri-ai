import { create } from 'zustand';

interface IState {
  favorites: string[];
  setFavorites: (favorites: string[]) => void;
}

export const useFavoriteStore = create<IState>((set) => ({
  favorites: [],
  setFavorites: (favorites: string[]) => set(() => ({ favorites })),
}));
