import { create } from 'zustand';

// TODO: legacy 파기 예정
export interface FindAccountResponse {
  loginType: string;
  loginTypeT: string;
  userCode: string;
  email: string;
}
type AuthState = {
  isOpenFindEmail: boolean;
  setOpenFindEmail: (isOpenFindEmail: boolean) => void;
  isOpenSelectAccount: boolean;
  setOpenSelectAccount: (isOpenSelectAccount: boolean) => void;
  isOpenChangePassword: boolean;
  setOpenChangePassword: (isOpenChangePassword: boolean) => void;
  verification: any;
  setVerification: (verification: any) => void;
  accounts: FindAccountResponse[];
  setAccounts: (accounts: FindAccountResponse[]) => void;
  selectedAcount?: FindAccountResponse;
  setSelectedAccount: (selectedAcount: FindAccountResponse) => void;
  isOpenConfirm: boolean;
  setOpenConfirm: (isOpenConfirm: boolean) => void;
};

const useAuthStore = create<AuthState>((set) => ({
  isOpenFindEmail: false,
  setOpenFindEmail: (isOpenFindEmail) => set({ isOpenFindEmail }),
  isOpenSelectAccount: false,
  setOpenSelectAccount: (isOpenSelectAccount) => set({ isOpenSelectAccount }),
  isOpenChangePassword: false,
  setOpenChangePassword: (isOpenChangePassword) => set({ isOpenChangePassword }),
  verification: null,
  setVerification: (verification) => set({ verification }),
  accounts: [],
  setAccounts: (accounts: any) => set({ accounts }),
  selectedAcount: undefined,
  // {
  // 	loginType : "",
  // 	loginTypeT : "",
  // 	userCode : "",
  // 	email : "",
  // },
  setSelectedAccount: (selectedAcount) => set({ selectedAcount }),
  isOpenConfirm: false,
  setOpenConfirm: (isOpenConfirm) => set({ isOpenConfirm }),
}));

export default useAuthStore;
