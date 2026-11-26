// lib/rasterUtils.ts
import parseGeoraster from "georaster";
import { createGeoRasterLayer } from "../createGeoRasterLayer";
import type { EnhancedGeoRaster } from "georaster-layer-for-leaflet";
import L from "leaflet";

export async function renderRasterLayer({
  blob,
  map,
  brightness = 1.5,
}: {
  blob: Blob;
  map: L.Map;
  brightness?: number;
}): Promise<L.Layer | null> {
  const arrayBuffer = await blob.arrayBuffer();
  const georaster = (await parseGeoraster(arrayBuffer)) as unknown as EnhancedGeoRaster;

  if (!georaster.values || !Array.isArray(georaster.values)) {
    throw new Error("GeoRaster values are undefined or invalid");
  }
  const minMaxPerBand = georaster.values.map((band) => {
    let min = Infinity;
    let max = -Infinity;
    for (const row of band) {
      for (const val of row) {
        if (typeof val === "number" && !isNaN(val)) {
          min = Math.min(min, val);
          max = Math.max(max, val);
        }
      }
    }
    return { min, max };
  });

  const layer = createGeoRasterLayer(georaster, minMaxPerBand, brightness);
  layer.addTo(map);
  return layer;
}
