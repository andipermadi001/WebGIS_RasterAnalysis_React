import type { EnhancedGeoRaster } from "georaster-layer-for-leaflet";
import type { BandStats } from "../api/useMapAnalysis";
import { usePanelStore, useUIStore } from "../store/useUIStore";

export async function parseRasterWithProgress(
  georaster: EnhancedGeoRaster,
  setProgress?: (v: number) => void,
  setPhase?: (phase: "fetch" | "parse" | "render" | null) => void
): Promise<BandStats[]> {
  setPhase?.("parse");
  setProgress?.(0);

  const bands: BandStats[] = [];
  const totalSteps =
    (georaster.numberOfRasters ?? georaster.values.length) * Math.ceil(georaster.height / 10);
  let currentStep = 0;

  for (let b = 0; b < (georaster.numberOfRasters ?? georaster.values.length); b++) {
    const band = georaster.values?.[b];
    if (!band) continue;

    let bandMin = Infinity;
    let bandMax = -Infinity;

    for (let y = 0; y < georaster.height; y += 10) {
      const row = band[y];
      if (!row) continue;

      for (let x = 0; x < georaster.width; x += 10) {
        const value = row[x];
        if (value !== null && !isNaN(value)) {
          if (value < bandMin) bandMin = value;
          if (value > bandMax) bandMax = value;
        }
      }

      currentStep++;
      const percent = Math.round((currentStep / totalSteps) * 100);
      setProgress?.(percent);
      await new Promise((r) => setTimeout(r, 0));
    }

    bands.push({ band: b + 1, min: bandMin, max: bandMax });
  }

  setProgress?.(100);
  setTimeout(() => {
    useUIStore.getState().setSidebarOpen(true);
  }, 500);

  setTimeout(() => {
    useUIStore.getState().setShowPanel(true);
  }, 500);

  setTimeout(() => {
    usePanelStore.getState().openPanel("UploadRaster");
  }, 1200);
  return bands;
}
