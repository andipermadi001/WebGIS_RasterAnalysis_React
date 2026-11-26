import GeoRasterLayer from "georaster-layer-for-leaflet";
import type { EnhancedGeoRaster } from "georaster-layer-for-leaflet";
import type L from "leaflet";

export function createGeoRasterLayer(
  georaster: EnhancedGeoRaster,
  minMaxPerBand: { min: number; max: number }[],
  brightness = 1.5
): L.Layer {
  const scale = (value: number | null | undefined, bandIndex: number) => {
    if (value == null || !Number.isFinite(value)) return 0;
    const range = minMaxPerBand[bandIndex];
    if (!range || !Number.isFinite(range.min) || !Number.isFinite(range.max)) {
      return 0;
    }
    const span = range.max - range.min;
    const normalized = span === 0 ? 0 : (value - range.min) / span;
    return Math.min(255, Math.max(0, normalized * 255 * brightness));
  };

  return new GeoRasterLayer({
    georaster,
    opacity: 0.9,
    resolution: 256,
    pixelValuesToColorFn: (values: (number | null)[]) => {
      if (!values?.length) return "#00000000";

      if (georaster.numberOfRasters === 3) {
        return `rgb(${scale(values[0], 0)}, ${scale(values[1], 1)}, ${scale(values[2], 2)})`;
      }

      if ((georaster.numberOfRasters ?? 0) >= 11) {
        return `rgb(${scale(values[3], 3)}, ${scale(values[2], 2)}, ${scale(values[1], 1)})`;
      }

      const gray = scale(values[0], 0);
      return `rgb(${gray}, ${gray}, ${gray})`;
    },
  }) as L.Layer;
}
