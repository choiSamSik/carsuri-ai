import { create } from 'zustand';

type TPosition =
  | 'top-left'
  | 'top-right'
  | 'top-center'
  | 'down-left'
  | 'down-right'
  | 'down-center'
  | 'mid-left'
  | 'mid-right'
  | 'mid-center';

interface ToastState {
  toast: string | null;
  position: TPosition;
  profileImg?: string;
  showToast: (message: string, position?: TPosition, profileImg?: string) => void;
  clearToast: () => void;
}

/**
 * toast message store
 */
const useToastStore = create<ToastState>((set) => ({
  toast: null,
  position: 'down-center',
  showToast: (message: string, position: TPosition = 'down-center', profileImg?: string) => {
    set({ toast: message, position, profileImg });
    setTimeout(() => {
      set({ toast: null });
    }, 2000);
  },
  clearToast: () => set({ toast: null }),
}));

export default useToastStore;
