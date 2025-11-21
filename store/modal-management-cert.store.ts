import { create } from 'zustand';

interface ModalCertState {
  modalManagementCertOpen: boolean;
  showModalManagementCert: () => void;
  closeModalManagementCert: () => void;
  name: string;
  setName: (name: string) => void;
  phoneNumber: string;
  setPhoneNumber: (phoneNumber: string) => void;
  success: boolean;
  setSuccess: (success: boolean | undefined) => void;
}

const modalManagementCertStore = create<ModalCertState>((set) => ({
  modalManagementCertOpen: false,
  showModalManagementCert: () => set({ modalManagementCertOpen: true }),
  closeModalManagementCert: () =>
    set({
      modalManagementCertOpen: false,
    }),
  name: '',
  setName: (name) => set({ name }),
  phoneNumber: '',
  setPhoneNumber: (phoneNumber) => set({ phoneNumber }),
  success: false,
  setSuccess: (success) => set({ success }),
}));

export default modalManagementCertStore;
