import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, LayersControl } from "react-leaflet";
import L, { LatLngBounds } from "leaflet";
import parseGeoraster from "georaster";
import GeoRasterLayer from "georaster-layer-for-leaflet";
import "leaflet/dist/leaflet.css";
import { GeoRasterLayerWrapper } from "./GeoRasterLayerWrapper";

// Definisi tipe untuk raster
interface Raster {
  url: string;
  name: string;
}

// Pindahkan konstanta ke luar komponen agar tidak perlu dimasukkan ke dependency
const rasterUrls: Raster[] = [
  {
    url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/analysis-result/68d645365fd6507fc4fe8665_ndbi_1761488480850-Sentinel2_TrueColor_2024_test_b1-b12.tif",
    name: "Raster 1",
  },
  {
    url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/analysis-result/68d645365fd6507fc4fe8665_nddi_1761488480850-Sentinel2_TrueColor_2024_test_b1-b12.tif",
    name: "Raster 2",
  },
];

const MapComponent: React.FC = () => {
  // pakai tipe L.Map | null
  const mapRef = useRef<L.Map | null>(null);

  // state untuk menyimpan layer-layer raster (Leaflet Layer)
  const [rasterLayers, setRasterLayers] = useState<{ [key: string]: L.Layer }>(
    {},
  );

  useEffect(() => {
    let cancelled = false;

    const loadRasters = async () => {
      try {
        const results = await Promise.all(
          rasterUrls.map(async (raster) => {
            const response = await fetch(raster.url);
            if (!response.ok) {
              throw new Error(
                `Failed to fetch ${raster.url}: ${response.statusText}`,
              );
            }
            const buffer = await response.arrayBuffer();
            const georaster = await parseGeoraster(buffer);
            return { georaster, name: raster.name };
          }),
        );

        if (cancelled) return;

        const layers: { [key: string]: L.Layer } = {};

        results.forEach(({ georaster, name }) => {
          const layer = new GeoRasterLayer({
            georaster,
            opacity: 0.7,
            pixelValuesToColorFn: (values: (number | null)[]) => {
              if (values.length === 3) {
                const [red, green, blue] = values;

                if (red == null || green == null || blue == null) {
                  return null;
                }

                return `rgb(${red}, ${green}, ${blue})`;
              } else if (values.length === 1) {
                const value = values[0];

                if (value == null) return null;

                return value > 0
                  ? `rgba(${value}, ${value}, ${value}, 0.8)`
                  : null;
              }

              return null;
            },
            resolution: 256,
          }) as unknown as L.Layer; // cast ke L.Layer agar cocok di state

          layers[name] = layer;
        });

        setRasterLayers(layers);

        // Fit bounds ke raster pertama bila tersedia
        const firstLayer = Object.values(layers)[0] as GeoRasterLayer & {
          getBounds?: () => LatLngBounds;
        };

        // Jika peta sudah di-ref dan layer punya getBounds -> fitBounds
        if (mapRef.current && typeof firstLayer?.getBounds === "function") {
          const bounds = firstLayer.getBounds();
          if (bounds && typeof mapRef.current.fitBounds === "function") {
            mapRef.current.fitBounds(bounds);
          }
        }
      } catch (err) {
        console.error("Error loading GeoTIFFs:", err);
      }
    };

    loadRasters();

    return () => {
      cancelled = true;
    };
  }, []); // safe : rasterUrls berada di luar komponen

  return (
    // Pasang ref langsung ke MapContainer — ini kompatibel dengan tipe React/Leaflet
    // cast ref agar TypeScript tidak protes
    <MapContainer
      ref={mapRef as unknown as React.Ref<L.Map>}
      center={[0, 0]}
      zoom={2}
      style={{ height: "600px", width: "100%" }}
    >
      <LayersControl position="topleft">
        {Object.entries(rasterLayers).map(([name, layer]) => (
          <LayersControl.Overlay key={name} name={name} checked>
            {/* GeoRasterLayerWrapper harus menambahkan layer ke peta saat mount.
                Pastikan wrapper menerima prop 'layer' dan menambahkan ke map di effect-nya */}
            <GeoRasterLayerWrapper layer={layer} />
          </LayersControl.Overlay>
        ))}

        <LayersControl.BaseLayer name="OpenStreetMap">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
        </LayersControl.BaseLayer>
      </LayersControl>
    </MapContainer>
  );
};

export default MapComponent;
