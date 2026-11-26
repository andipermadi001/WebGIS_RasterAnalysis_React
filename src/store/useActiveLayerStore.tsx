// store/useActiveLayerStore.ts
import { create } from "zustand";

export type LayerType = "original" | "NDVI" | "NDBI" | "NDDI";

interface ActiveLayerState {
  activeLayer: LayerType;
  setActiveLayer: (type: LayerType) => void;
}

export const useActiveLayerStore = create<ActiveLayerState>((set) => ({
  activeLayer: "original",
  setActiveLayer: (type) => set({ activeLayer: type }),
}));
