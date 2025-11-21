import { create } from 'zustand';

interface ModalState {
  profileName: string | null;
  profileImg: string | null;
  modalSwitchProfileOpen: boolean;
  showModalSwitchProfile: (profileName: string, profileImg: string) => void;
  closeModalSwitchProfile: () => void;
}

const modalSwitchProfileStore = create<ModalState>((set) => ({
  profileName: null,
  profileImg: null,
  modalSwitchProfileOpen: false,
  showModalSwitchProfile: (profileName, profileImg) =>
    set({ modalSwitchProfileOpen: true, profileName, profileImg }),
  closeModalSwitchProfile: () =>
    set({
      profileName: null,
      modalSwitchProfileOpen: false,
    }),
}));

export default modalSwitchProfileStore;
