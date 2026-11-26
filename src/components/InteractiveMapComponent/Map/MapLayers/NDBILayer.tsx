import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import parseGeoraster from "georaster";
import GeoRasterLayer from "georaster-layer-for-leaflet";
import type { EnhancedGeoRaster } from "georaster-layer-for-leaflet";
import { useLayerStore } from "../../../../store/useLayerStore";

const NDBILayer: React.FC = () => {
  const map = useMap();
  const layerRef = useRef<L.Layer | null>(null);
  const removeLayer = useLayerStore((s) => s.removeLayer);
  const setLayer = useLayerStore((s) => s.setLayer);

  useEffect(() => {
    let isMounted = true;

    const loadLayer = async () => {
      const url = "/rasters/ndbi.tif";
      const response = await fetch(url);
      const blob = await response.blob();
      const arrayBuffer = await blob.arrayBuffer();
      const georaster = (await parseGeoraster(
        arrayBuffer
      )) as unknown as EnhancedGeoRaster;

      if (!isMounted) return;

      const layer = new GeoRasterLayer({
        georaster,
        opacity: 0.7,
        resolution: 256,
      });

      layer.addTo(map);
      layerRef.current = layer;
      setLayer("NDBI", layer);
      console.log("📦 NDBI layer ditambahkan ke map");
    };

    loadLayer();

    return () => {
      isMounted = false;
      if (layerRef.current && map.hasLayer(layerRef.current)) {
        map.removeLayer(layerRef.current);
        removeLayer("NDBI");
        console.log("🧹 NDBI layer dihapus");
      }
    };
  }, [map, removeLayer, setLayer]);

  return null;
};

export default NDBILayer;
