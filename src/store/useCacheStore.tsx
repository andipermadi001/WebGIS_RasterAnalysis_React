import { create } from "zustand";
import { persist } from "zustand/middleware";

type CacheState = {
  analysisReady: boolean;
  setAnalysisReady: (v: boolean) => void;
};

export const useCacheStore = create<CacheState>()(
  persist(
    (set) => ({
      analysisReady: false,
      setAnalysisReady: (v: boolean) => set({ analysisReady: v }),
    }),
    {
      name: "analysisReady-storage", // 🧠 nama key di localStorage
    }
  )
);
