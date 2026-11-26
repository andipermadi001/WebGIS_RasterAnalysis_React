import { useEffect, useState } from "react";
import { useMap } from "react-leaflet";
import type L from "leaflet";

/**
 * Tracks Leaflet LayersControl overlay events for a named overlay.
 * The initial state is false and is updated whenever the user toggles it.
 */
export function useOverlayStatus(overlayName: string): boolean {
  const map = useMap();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleOverlayAdd = (event: L.LayersControlEvent) => {
      if (event.name === overlayName) setIsActive(true);
    };
    const handleOverlayRemove = (event: L.LayersControlEvent) => {
      if (event.name === overlayName) setIsActive(false);
    };

    map.on("overlayadd", handleOverlayAdd);
    map.on("overlayremove", handleOverlayRemove);

    return () => {
      map.off("overlayadd", handleOverlayAdd);
      map.off("overlayremove", handleOverlayRemove);
    };
  }, [map, overlayName]);

  return isActive;
}
