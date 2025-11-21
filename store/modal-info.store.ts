import { create } from 'zustand';

interface IModalInfo {
  title?: string;
  confirmTitle: string;
  description?: string;
  onConfirm: () => void;
}

interface ModalInfoState extends IModalInfo {
  open: boolean;
  title?: string;
  description?: string;
  closeModal: () => void;
  showModal: (props: IModalInfo) => void;
}

const modalInfoStore = create<ModalInfoState>((set) => ({
  open: false,
  title: '',
  confirmTitle: '',
  onConfirm: () => {},
  showModal: (props) => set({ ...props, open: true }),
  closeModal: () =>
    set({
      open: false,
      title: '',
      description: '',
      confirmTitle: '',
      onConfirm: () => {},
    }),
}));

export default modalInfoStore;
