import { StateCreator } from 'zustand';

type DeviceType = 'android' | 'iphone' | 'web' | 'mobileweb' | '';
interface Alert {
  isOpen: boolean;
  title: string;
  subtitle?: string;
}
export interface GlobalState {
  category: any;
  setCategory: (category: any) => void;
  isOpenMobile: boolean; // 모바일인증 전체 팝업
  setOpenMobile: (state: boolean) => void;
  isOpenLogin: boolean;
  setOpenLogin: (state: boolean) => void;
  isOpenConfirm: boolean;
  setOpenConfirm: (state: boolean) => void;
  isImageDark: boolean;
  setImageDark: (state: boolean) => void;
  device: DeviceType;
  setDevice: (device: DeviceType) => void;
  alert: Alert | null;
  setAlert: (alert: Alert | null) => void;
}

const useGlobalStore: StateCreator<GlobalState> = (set, get) => ({
  category: [],
  setCategory: (category: any) => set({ category }),
  isOpenMobile: false,
  setOpenMobile: (isOpenMobile) => set({ isOpenMobile }),
  isOpenLogin: false,
  setOpenLogin: (isOpenLogin) => set({ isOpenLogin }),
  isOpenConfirm: false,
  setOpenConfirm: (isOpenConfirm) => set({ isOpenConfirm }),
  isImageDark: false,
  setImageDark: (isImageDark) => set({ isImageDark }),
  device: '',
  setDevice: (device) => set({ device }),
  alert: null,
  setAlert: (alert) => set({ alert }),
});

export default useGlobalStore;
