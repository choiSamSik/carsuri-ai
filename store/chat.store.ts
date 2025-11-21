import { Client } from 'talkplus-sdk';
import { create } from 'zustand';

interface IState {
  client?: Client;
  setClient: (client: Client) => void;
}

export const chatClientStore = create<IState>((set) => ({
  setClient: (client) => set({ ...chatClientStore, client }),
}));
