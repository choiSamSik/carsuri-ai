import { create } from 'zustand';

import useGlobalStore, { GlobalState } from './globalSlice';

type StoreState = GlobalState;
const useStore = create<StoreState>((...a) => ({
  ...useGlobalStore(...a),
  // ...useListDataStore(...a),
}));

export default useStore;
