import { create } from 'zustand';

interface ModalCertState {
  modalCertOpen: boolean; // sms인증 모달 열림/닫힘
  showModalCert: () => void; // sms인증 모달 열기
  closeModalCert: () => void; // sms인증 모달 닫기
}

const modalCertStore = create<ModalCertState>((set) => ({
  modalCertOpen: false,
  showModalCert: () => set({ modalCertOpen: true }),
  closeModalCert: () =>
    set({
      modalCertOpen: false,
    }),
}));

export default modalCertStore;
