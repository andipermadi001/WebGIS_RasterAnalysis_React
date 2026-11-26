import XYZ from "ol/source/XYZ";
import TileLayer from "ol/layer/Tile";

export const switchBasemap = (
  key: "osm" | "esriImagery" | "esriStreet",
  baseLayer: TileLayer<XYZ> | null,
  basemapSources: Record<string, XYZ>
) => {
  if (!baseLayer) return;
  baseLayer.setSource(basemapSources[key]);
};
