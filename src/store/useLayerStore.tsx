import { create } from "zustand";
import type L from "leaflet";

export type AnalysisType = "NDVI" | "NDBI" | "NDDI" | "original";

interface LayerState {
  layerGroup: L.LayerGroup | null;
  layers: Partial<Record<AnalysisType, L.Layer>>;
  activeLayer: AnalysisType | null;
  activeLayerInstance: L.Layer | null;
  setLayerGroup: (group: L.LayerGroup) => void;
  setLayer: (type: AnalysisType, layer: L.Layer) => void;
  removeLayer: (type: AnalysisType) => void;
  setActiveLayer: (type: AnalysisType | null, layer?: L.Layer | null) => void;
  clearActiveLayer: () => void;
  clearAllLayers: () => void;
}

export const useLayerStore = create<LayerState>((set) => ({
  layerGroup: null,
  layers: {},
  activeLayer: null,
  activeLayerInstance: null,

  setLayerGroup: (group) => set({ layerGroup: group }),

  setLayer: (type, layer) =>
    set((state) => ({
      layers: { ...state.layers, [type]: layer },
    })),

  removeLayer: (type) =>
    set((state) => {
      const layers = { ...state.layers };
      delete layers[type];
      const wasActive = state.activeLayer === type;
      return {
        layers,
        ...(wasActive
          ? { activeLayer: null, activeLayerInstance: null }
          : {}),
      };
    }),

  setActiveLayer: (type, layer = null) =>
    set({
      activeLayer: type,
      activeLayerInstance: layer,
    }),

  clearActiveLayer: () =>
    set({ activeLayer: null, activeLayerInstance: null }),

  clearAllLayers: () =>
    set({ layers: {}, activeLayer: null, activeLayerInstance: null }),
}));
