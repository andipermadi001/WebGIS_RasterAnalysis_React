import GeoRasterLayer from "georaster-layer-for-leaflet";
import type { EnhancedGeoRaster } from "georaster-layer-for-leaflet";
import L from "leaflet";

/**
 * Fungsi untuk menentukan warna berdasarkan nilai NDVI/NDBI/NDDI
 * dengan colormap sederhana
 */
function getColorForValue(
  type: "NDVI" | "NDBI" | "NDDI",
  value: number | null
): string {
  if (value == null || isNaN(value)) return "#00000000";

  const v = Math.max(-1, Math.min(1, value)); // batasi -1 sampai 1

  switch (type) {
    case "NDVI": {
      // Hijau = vegetasi tinggi, merah = gundul
      const red = v < 0 ? 255 : Math.floor(255 * (1 - v));
      const green = v > 0 ? 255 : Math.floor(255 * (1 + v));
      const blue = 0;
      return `rgb(${red}, ${green}, ${blue})`;
    }

    case "NDBI": {
      // Merah = area terbangun, biru = vegetasi
      const red = Math.floor((255 * (v + 1)) / 2);
      const blue = Math.floor((255 * (1 - v)) / 2);
      return `rgb(${red}, 50, ${blue})`;
    }

    case "NDDI": {
      // Coklat = kering, hijau = basah
      const dryness = Math.floor(200 + v * 55);
      const green = Math.floor(255 - dryness);
      return `rgb(${dryness}, ${green}, 0)`;
    }

    default:
      return "#00000000";
  }
}

/**
 * Membuat layer untuk hasil analisis raster (NDVI, NDBI, NDDI)
 */
export function createAnalysisRasterLayer(
  georaster: EnhancedGeoRaster,
  type: "NDVI" | "NDBI" | "NDDI" = "NDVI",
  opacity: number = 0.9
): L.Layer {
  return new GeoRasterLayer({
    georaster,
    opacity,
    resolution: 256,
    pixelValuesToColorFn: (values: (number | null)[]) => {
      const val = values?.[0];
      return getColorForValue(type, val);
    },
  }) as L.Layer;
}
