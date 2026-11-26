import { RasterItem } from "../../../../types/rasterTypes";
import XYZ from "ol/source/XYZ";

// === BASEMAP SOURCES ===
export const basemapSources = {
  osm: new XYZ({
    url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attributions: "© OpenStreetMap contributors",
  }),
  esriImagery: new XYZ({
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attributions: "Tiles © Esri",
  }),
  esriStreet: new XYZ({
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    attributions: "Tiles © Esri",
  }),
};

export const rasterUrlsDemo: RasterItem[] = [
  {
    url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68d67c23e13bd6f1d188901c_ndbi_1760697172071-Sentinel2_TrueColor_2024_test_b1-b12.tif",
    name: "NDBI",
    color: "ndbi",
  },
  {
    url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68d645365fd6507fc4fe8665_nddi_1761488480850-Sentinel2_TrueColor_2024_test_b1-b12.tif",
    name: "NDDI",
    color: "nddi",
  },
  {
    url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68f0a391bbdb153b2651f6b3_ndvi_1760604568044-Sentinel2_TrueColor_2024_test_b1-b12.tif",
    name: "NDVI",
    color: "default",
  },
];
