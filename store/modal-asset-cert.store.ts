import { create } from 'zustand';

interface ModalCertState {
  modalAssetCertOpen: boolean; // sms인증 모달 열림/닫힘
  showModalAssetCert: () => void; // sms인증 모달 열기
  closeModalAssetCert: () => void; // sms인증 모달 닫기
  propertyOwnershipId: string; // sms인증 propertyOwnershipId
  setPropertyOwnershipId: (propertyOwnershipId: string) => void; // sms인증 propertyOwnershipId set
  defaultPhoneNumber: string; // sms인증 기본 전화번호 값
  setDefaultPhoneNumber: (defaultPhoneNumber: string) => void; // sms인증 기본 전화번호 값 설정
}

const modalAssetCertStore = create<ModalCertState>((set) => ({
  modalAssetCertOpen: false,
  showModalAssetCert: () => set({ modalAssetCertOpen: true }),
  closeModalAssetCert: () =>
    set({
      modalAssetCertOpen: false,
    }),
  defaultPhoneNumber: '',
  setDefaultPhoneNumber: (defaultPhoneNumber) => set({ defaultPhoneNumber }),
  propertyOwnershipId: '',
  setPropertyOwnershipId: (propertyOwnershipId) => set({ propertyOwnershipId }),
}));

export default modalAssetCertStore;
