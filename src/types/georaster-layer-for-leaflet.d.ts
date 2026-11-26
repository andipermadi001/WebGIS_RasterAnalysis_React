// types/georaster-layer-for-leaflet.d.ts - ENHANCED VERSION
declare module "georaster-layer-for-leaflet" {
  import L from "leaflet";
  import { ParsedGeoRaster } from "georaster";

  // Extend ParsedGeoRaster dengan property yang missing
  interface EnhancedGeoRaster extends ParsedGeoRaster {
    width: number;
    height: number;
    numberOfRasters?: number;
    colorMap?: { [key: number]: string };
  }

  interface GeoRasterLayerOptions {
    georaster: EnhancedGeoRaster;
    opacity?: number;
    resolution?: number;
    pixelValuesToColorFn?: (values: (number | null)[]) => string | null;
  }

  class GeoRasterLayer extends L.Layer {
    constructor(options: GeoRasterLayerOptions);
    addTo(map: L.Map | L.LayerGroup): this;
  }

  export default GeoRasterLayer;
  export { EnhancedGeoRaster };
}
