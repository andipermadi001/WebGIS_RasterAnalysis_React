import { create } from "zustand";

export type AnalysisState = {
  ndviUrl: string;
  ndbiUrl: string;
  nddiUrl: string;
  setUrls: (urls: Partial<AnalysisState>) => void;
  reset: () => void;
};

export const useAnalysisStore = create<AnalysisState>((set) => ({
  ndviUrl: "",
  ndbiUrl: "",
  nddiUrl: "",
  setUrls: (urls) => set((state) => ({ ...state, ...urls })),
  reset: () => set({ ndviUrl: "", ndbiUrl: "", nddiUrl: "" }),
}));
