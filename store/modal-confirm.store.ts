// modal-confirm.store.ts
import { create } from 'zustand';
import { ReactNode } from 'react';

interface ModalState {
  open: boolean;
  title: string | ReactNode;
  description?: string | ReactNode;
  cancelTitle?: string;
  confirmTitle: string;
  isHistoryPush?: boolean;
  canClose?: boolean;
  isConfirmHistoryBack?: boolean;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

interface ModalActions {
  showModal: (props: Omit<ModalState, 'open'>) => void;
  closeModal: () => void;
}

const useModalConfirmStore = create<ModalState & ModalActions>((set) => ({
  open: false,
  title: '',
  description: '',
  cancelTitle: '취소',
  confirmTitle: '확인',
  isHistoryPush: false,
  canClose: true,
  isConfirmHistoryBack: false,
  onConfirm: () => {},
  onCancel: () => {},
  showModal: (props) => set({ ...props, open: true }),
  closeModal: () =>
    set({
      open: false,
      title: '',
      description: '',
      cancelTitle: '취소',
      confirmTitle: '확인',
      isHistoryPush: false,
      canClose: true,
      isConfirmHistoryBack: false,
      onConfirm: () => {},
      onCancel: () => {},
    }),
}));

export default useModalConfirmStore;