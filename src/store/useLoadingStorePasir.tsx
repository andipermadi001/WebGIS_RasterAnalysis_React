// store/loadingStore.ts
import { create } from "zustand";

interface LoadingStorePasir {
  isLoading: boolean;
  setLoading: (value: boolean) => void;
}

export const useLoadingStorePasir = create<LoadingStorePasir>((set) => ({
  isLoading: false,
  setLoading: (value) => set({ isLoading: value }),
}));
