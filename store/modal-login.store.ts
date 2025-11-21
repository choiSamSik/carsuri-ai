import { create } from 'zustand';

interface ModalLoginState {
  modalLoginOpen: boolean;
  email: string;
  url?: string;
  noHomeBack: boolean;
  isHistoryPush: boolean;
  showModalLogin: () => void;
  showModalLoginWithInitialEmail: (email: string) => void;
  setUrl: (url: string) => void;
  closeModalLogin: () => void;
  setNoHomeBack?: (noHomeBack: boolean) => void;
  setIsHistoryPush?: (isHistoryPush: boolean) => void;
}

const modalLoginStore = create<ModalLoginState>((set) => ({
  modalLoginOpen: false,
  noHomeBack: false,
  isHistoryPush: true,
  showModalLogin: () => set({ modalLoginOpen: true }),
  closeModalLogin: () =>
    set({
      modalLoginOpen: false,
    }),
  email: '',
  url: '',
  showModalLoginWithInitialEmail: (email) => set({ modalLoginOpen: true, email }),
  setUrl: (url) => set({ url }),
  setNoHomeBack: (noHomeBack) => set({ noHomeBack }),
  setIsHistoryPush: (isHistoryPush) => set({ isHistoryPush }),
}));

export default modalLoginStore;
