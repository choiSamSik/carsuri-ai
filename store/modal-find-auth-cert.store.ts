import { create } from 'zustand';

interface ModalCertState {
  modalFindAuthCertOpen: boolean; // sms인증 모달 열림/닫힘
  showModalFindAuthCert: () => void; // sms인증 모달 열기
  closeModalFindAuthCert: () => void; // sms인증 모달 닫기
  success: boolean; // sms인증 성공 여부
  setSuccess: (success: boolean | undefined) => void; // sms인증 성공 여부 설정
}

const modalFindAuthCertStore = create<ModalCertState>((set) => ({
  modalFindAuthCertOpen: false,
  showModalFindAuthCert: () => set({ modalFindAuthCertOpen: true }),
  closeModalFindAuthCert: () =>
    set({
      modalFindAuthCertOpen: false,
    }),
  success: false,
  setSuccess: (success) => set({ success }),
}));

export default modalFindAuthCertStore;
