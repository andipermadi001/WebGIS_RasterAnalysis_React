import ImageLayer from "ol/layer/Image";
import { ImageStatic } from "ol/source";
import chroma from "chroma-js";

export interface RasterItem {
  url: string;
  name: string;
  color: "ndbi" | "nddi" | "default";
}

export interface LoadedRaster {
  layer: ImageLayer<ImageStatic>;
  name: string;
  min: number;
  max: number;
  scale: chroma.Scale<chroma.Color>;
  extent: [number, number, number, number];
}

export interface Props {
  isDemo: boolean;
  ndbiUrl: string;
  ndviUrl: string;
  nddiUrl: string;
}
