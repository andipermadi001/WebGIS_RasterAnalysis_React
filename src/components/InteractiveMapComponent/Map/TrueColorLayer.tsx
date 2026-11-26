// components/TrueColorLayer.tsx - FIXED VERSION
import { useEffect, useRef, useState } from "react";
import parseGeoraster from "georaster";
import GeoRasterLayer from "georaster-layer-for-leaflet";
import L from "leaflet";
import { useMap } from "react-leaflet";
import { loadRasterBlob } from "../../../lib/loadRasterBlob";
import { useOverlayStatus } from "../../../hooks/useOverlayStatus";

interface OriginalTrueColorLayerProps {
  url: string;
  userId: string;
  originalRasterUser: string;
  setLoading?: (loading: boolean) => void;
  setProgress?: (v: number) => void;
  setLoadPhase?: (phase: "fetch" | "parse" | "render" | null) => void;
  onOriginalReady?: () => void;
}

const OriginalTrueColorLayer: React.FC<OriginalTrueColorLayerProps> = ({
  url,
  userId,
  originalRasterUser,
  setLoading,
  setProgress,
  setLoadPhase,
  onOriginalReady,
}) => {
  const geoTiffLayerRef = useRef<InstanceType<typeof GeoRasterLayer> | null>(
    null,
  );
  const [isLayerLoaded, setIsLayerLoaded] = useState(false);
  const map = useMap();

  const isOverlayActive = useOverlayStatus("Original Raster");

  useEffect(() => {
    console.log(
      `🎯 [TRUE COLOR] Overlay: ${isOverlayActive}, LayerLoaded: ${isLayerLoaded}, LayerRef: ${
        geoTiffLayerRef.current ? "EXISTS" : "NULL"
      }`,
    );

    // CASE 1: Overlay inactive - remove layer if exists
    if (!isOverlayActive) {
      if (geoTiffLayerRef.current) {
        console.log("🧹 [TRUE COLOR] Removing layer (overlay inactive)");
        map.removeLayer(geoTiffLayerRef.current);
        geoTiffLayerRef.current = null;
        setIsLayerLoaded(false);
      }
      return;
    }

    // CASE 2: Overlay active BUT layer already loaded - just ensure it's on map
    if (isOverlayActive && isLayerLoaded && geoTiffLayerRef.current) {
      console.log("⏩ [TRUE COLOR] Layer already loaded, ensuring on map");
      // Pastikan layer ada di map
      if (!map.hasLayer(geoTiffLayerRef.current)) {
        map.addLayer(geoTiffLayerRef.current);
      }
      return;
    }

    // CASE 3: Overlay active AND layer not loaded - load the layer
    if (isOverlayActive && !isLayerLoaded) {
      console.log("🚀 [TRUE COLOR] Loading new layer...");
      loadLayer();
    }

    async function loadLayer() {
      const isMounted = true;

      try {
        setLoading?.(true);
        setLoadPhase?.("fetch");
        setProgress?.(0);

        const blob = await loadRasterBlob(
          url,
          userId,
          originalRasterUser,
          "original",
          url,
          setProgress,
          setLoadPhase,
        );

        if (!blob || !isMounted) return;

        setLoadPhase?.("parse");
        const arrayBuffer = await blob.arrayBuffer();
        const georaster = await parseGeoraster(arrayBuffer);

        if (!isMounted) return;

        console.log("✅ [TRUE COLOR] Creating raster layer...");

        const layer = new GeoRasterLayer({
          georaster,
          pixelValuesToColorFn: (pixelValues: (number | null)[]) => {
            if (!pixelValues || pixelValues.length < 4) return null;

            const red = pixelValues[3];
            const green = pixelValues[2];
            const blue = pixelValues[1];

            if (red == null || green == null || blue == null) {
              return null;
            }

            const normalize = (value: number) =>
              Math.min(255, Math.max(0, (value / 3000) * 255));

            return `rgb(${normalize(red)}, ${normalize(green)}, ${normalize(blue)})`;
          },
          resolution: 256,
          opacity: 1.0,
        });

        // Double check sebelum add
        if (isMounted && isOverlayActive && !geoTiffLayerRef.current) {
          geoTiffLayerRef.current = layer;
          map.addLayer(layer);
          console.log(geoTiffLayerRef);
          setIsLayerLoaded(true);
          console.log("✅ [TRUE COLOR] Layer added successfully");
        }

        setLoadPhase?.("render");
        setLoading?.(false);
        onOriginalReady?.();

        if (
          georaster.xmin &&
          georaster.xmax &&
          georaster.ymin &&
          georaster.ymax
        ) {
          map.fitBounds(
            L.latLngBounds([
              [georaster.ymin, georaster.xmin],
              [georaster.ymax, georaster.xmax],
            ]),
          );
        }
      } catch (err) {
        console.error("❌ [TRUE COLOR] Error:", err);
        if (isMounted) {
          setLoading?.(false);
        }
      }
    }

    return () => {
      // Cleanup function - hanya reset flags, jangan remove layer di sini
      console.log("🧹 [TRUE COLOR] Cleanup function called");
    };
  }, [
    isOverlayActive,
    isLayerLoaded,
    url,
    userId,
    originalRasterUser,
    map,
    setLoading,
    setProgress,
    setLoadPhase,
    onOriginalReady,
  ]);

  return null;
};

export default OriginalTrueColorLayer;
