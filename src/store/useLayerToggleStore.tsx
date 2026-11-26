import { create } from "zustand";

interface LayerToggleState {
  showNDVI: boolean;
  showNDBI: boolean;
  showNDDI: boolean;
  setLayerVisibility: (layer: "ndvi" | "ndbi" | "nddi") => void;
  toggleLayer: (layer: "ndvi" | "ndbi" | "nddi") => void;
}

export const useLayerToggleStore = create<LayerToggleState>((set, get) => ({
  showNDVI: true,
  showNDBI: true,
  showNDDI: true,

  // hanya satu layer aktif, atau semua false jika klik layer yang sudah aktif
  setLayerVisibility: (layer) => {
    const state = get();
    const isAlreadyActive =
      (layer === "ndvi" && state.showNDVI) ||
      (layer === "ndbi" && state.showNDBI) ||
      (layer === "nddi" && state.showNDDI);

    if (isAlreadyActive) {
      // jika layer yang diklik sudah aktif, semua false
      set({ showNDVI: false, showNDBI: false, showNDDI: false });
    } else {
      // set hanya layer yang diklik true, yang lain false
      set({
        showNDVI: layer === "ndvi",
        showNDBI: layer === "ndbi",
        showNDDI: layer === "nddi",
      });
    }
  },

  // Alias for the legacy panel component.
  toggleLayer: (layer) => {
    const state = get();
    const isAlreadyActive =
      (layer === "ndvi" && state.showNDVI) ||
      (layer === "ndbi" && state.showNDBI) ||
      (layer === "nddi" && state.showNDDI);

    set({
      showNDVI: !isAlreadyActive && layer === "ndvi",
      showNDBI: !isAlreadyActive && layer === "ndbi",
      showNDDI: !isAlreadyActive && layer === "nddi",
    });
  },
}));
