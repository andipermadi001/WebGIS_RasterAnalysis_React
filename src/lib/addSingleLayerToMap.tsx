// src/lib/mapLayerUtils.ts
import { useLayerStore, type AnalysisType } from "../store/useLayerStore";
import L from "leaflet";

export function addSingleLayerToMap(id: AnalysisType, layer: L.Layer, map: L.Map) {
  const { layers, setLayer, removeLayer } = useLayerStore.getState();

  Object.entries(layers).forEach(([existingId, existingLayer]) => {
    if (existingId !== id) {
      map.removeLayer(existingLayer);
      removeLayer(existingId as AnalysisType);
    }
  });

  layer.addTo(map);
  setLayer(id, layer);
}
