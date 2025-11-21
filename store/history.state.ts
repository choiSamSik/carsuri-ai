import { create } from 'zustand';

interface HistoryState {
  callbackStack: (() => void)[];
  currentId: number;
  push: (key: string, setState: (() => void) | null, callback: () => void) => void;
  pop: () => void;
}

const generateRandomString = (length: number = 6): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    result += characters[randomIndex];
  }

  return result;
};

export const useHistoryStore = create<HistoryState>((set, get) => ({
  callbackStack: [],
  currentId: 0,
  push: (key, setState, callback) => {
    const { callbackStack, currentId } = get();

    const newId = currentId + 1;
    const updatedStack = [...callbackStack, callback];

    setState?.();

    const cleanedHref = window.location.href.split('#')[0];
    const randomString = generateRandomString();
    const newUrl = `${cleanedHref}#${key}${randomString}`;

    // pushState 대신 replaceState 사용
    window.history.pushState({ id: newId }, '', newUrl);

    set({ callbackStack: updatedStack, currentId: newId });
  },
  pop: () => {
    const { callbackStack, currentId } = get();

    if (callbackStack.length > 0) {
      const callback = callbackStack[callbackStack.length - 1];
      callback?.();

      // 히스토리 상태를 덮어 씌우기 위해 replaceState 사용
      const cleanedHref = window.location.href.split('#')[0];
      const previousUrl = `${cleanedHref}#`;
      window.history.replaceState({ id: currentId - 1 }, '', previousUrl);

      set({ callbackStack: callbackStack.slice(0, -1) });
    }
  },
}));
