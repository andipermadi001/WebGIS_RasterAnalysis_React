import { useEffect } from "react";
import { useMap } from "react-leaflet/hooks";

// Komponen wrapper untuk GeoRasterLayer
interface GeoRasterLayerWrapperProps {
  layer: L.Layer;
}

export const GeoRasterLayerWrapper: React.FC<GeoRasterLayerWrapperProps> = ({
  layer,
}) => {
  const map = useMap();

  useEffect(() => {
    if (map) {
      layer.addTo(map);
      return () => {
        map.removeLayer(layer);
      };
    }
  }, [map, layer]);

  return null;
};
