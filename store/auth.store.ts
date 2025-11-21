import { create } from 'zustand';

export interface AuthState {
  login: boolean | undefined;
  setLogin: (login: boolean) => void;
  cert: boolean;
  setCert: (cert: boolean) => void;
  isFetching: boolean;
  setIsFetching: (fetching: boolean) => void;
  isLoading: boolean;
  setIsLoading: (fetching: boolean) => void;
  status: string;
  setStatus: (status: string) => void;
  newUserStatus : any;
  setNewUserStatus : (status : any) => void;
}

export const authStore = create<AuthState>((set) => ({
  login: undefined,
  setLogin: (login: boolean) => set({ ...authStore, login }),
  cert: false,
  setCert: (cert: boolean) => set({ ...authStore, cert }),
  isFetching: true,
  setIsFetching: (isFetching: boolean) => set({ ...authStore, isFetching }),
  isLoading: true,
  setIsLoading: (isLoading: boolean) => set({ ...authStore, isLoading }),
  status: '',
  setStatus: (status: string) => set({ ...authStore, status }),
  newUserStatus : '',
  setNewUserStatus: (newUserStatus: any) => set({ newUserStatus })
}));