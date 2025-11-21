import { create } from 'zustand';

interface ModalChangePasswordState {
  openModalChangePassword: boolean;
  email: string;
  isHistoryPush?: boolean;
  setEmail: (email: string) => void;
  showModalChangePassword: (props: { email: string; isHistoryPush?: boolean }) => void;
  closeModalChangePassword: () => void;
}

const modalChangePasswordStore = create<ModalChangePasswordState>((set) => ({
  openModalChangePassword: false,
  email: '',
  setEmail: (email: any) => set({ email }),
  showModalChangePassword: (props) => set({ ...props, openModalChangePassword: true }),
  closeModalChangePassword: () => set({ isHistoryPush: true, openModalChangePassword: false }),
}));

export default modalChangePasswordStore;
