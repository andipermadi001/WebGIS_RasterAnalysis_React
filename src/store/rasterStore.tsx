import { create } from "zustand";

// untuk passing data antar komponen di beda parent

type BandStats = { band: number; min: number; max: number };

export type RasterInfo = {
  uploadedAt: string;
  crs: number;
  width: number;
  height: number;
  bandCount: number;
  bands: BandStats[];
};

type RasterState = {
  rasterInfo: RasterInfo | null;
  setRasterInfo: (info: RasterInfo) => void;
};

export const useRasterStore = create<RasterState>((set) => ({
  rasterInfo: null,
  setRasterInfo: (info) => set({ rasterInfo: info }),
}));
