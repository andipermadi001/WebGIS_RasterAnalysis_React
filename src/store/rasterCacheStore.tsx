import { create } from "zustand";
import { persist } from "zustand/middleware";

type RasterCacheStore = {
  rasterUrls: Record<string, string>; // untuk UI (reactive)
  rawCache: Record<string, Blob>; // non-reactive internal cache
  setRasterBlob: (id: string, blob: Blob) => void;
  getRasterBlob: (id: string) => Blob | undefined;
  clearRasterCache: () => void;
};

export const useRasterCacheStore = create<RasterCacheStore>()(
  persist(
    (set, get) => ({
      rasterUrls: {},
      rawCache: {},

      setRasterBlob: (id, blob) => {
        // Simpan blob non-reactive
        get().rawCache[id] = blob;

        // Buat URL baru
        const url = URL.createObjectURL(blob);

        // Update hanya jika belum ada → mencegah loop render
        set((state) => {
          if (state.rasterUrls[id]) return state;
          return { rasterUrls: { ...state.rasterUrls, [id]: url } };
        });

        console.log(`✅ Raster ${id} disimpan ke cache.`);
      },

      getRasterBlob: (id) => get().rawCache[id],

      clearRasterCache: () => {
        set({ rasterUrls: {}, rawCache: {} });
        console.log("🧹 Cache raster dibersihkan.");
      },
    }),
    { name: "raster-cache-store" }
  )
);
