import { create } from 'zustand';

interface adState {
  isAdTopOpen: boolean;
  isAdBottomOpen : boolean
  showAdTop: () => void; 
  closeAdTop: () => void; 
  showAdBottom: () => void; 
  closeAdBottom: () => void; 
}

const adStore = create<adState>((set) => ({
  isAdTopOpen: false,
  isAdBottomOpen : false,
  showAdTop: () => set({isAdTopOpen : true}),
  closeAdTop: () => set({isAdTopOpen : false}),
  showAdBottom: () => set({isAdBottomOpen : true}),
  closeAdBottom: () => set({isAdBottomOpen : false}),
}));

export default adStore;
