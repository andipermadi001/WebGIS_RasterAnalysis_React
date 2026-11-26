// import { useEffect } from "react";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import L from "leaflet";
// import parseGeoraster from "georaster";
// import GeoRasterLayer, { GeoRaster } from "georaster-layer-for-leaflet";

// interface Props {
//   type: "NDVI" | "NDBI" | "NDWI";
// }

// const rasterUrlMap = {
//   NDVI: "/rasters/ndvi.tif",
//   NDBI: "/rasters/ndbi.tif",
//   NDWI: "/rasters/ndwi.tif",
// };

// const AnalysisRasterLayer: React.FC<Props> = ({ type }) => {
//   const map = useLayerStore((s) => s.map);
//   const setAnalysisLayer = useLayerStore((s) => s.setAnalysisLayer);

//   useEffect(() => {
//     if (!map) return;

//     let activeLayer: L.Layer | null = null;
//     let cancelled = false;

//     const loadLayer = async () => {
//       try {
//         const url = rasterUrlMap[type];
//         const response = await fetch(url);
//         const blob = await response.blob();
//         const arrayBuffer = await blob.arrayBuffer();
//         const georaster = (await parseGeoraster(
//           arrayBuffer
//         )) as unknown as GeoRaster; // gunakan any agar kompatibel

//         if (cancelled) return;

//         const layer = new GeoRasterLayer({
//           georaster,
//           opacity: 0.7,
//           resolution: 256,
//         });

//         layer.addTo(map);
//         setAnalysisLayer(type, layer);
//         activeLayer = layer;
//         console.log(`✅ Layer ${type} ditambahkan ke peta`);
//       } catch (error) {
//         console.error(`❌ Gagal memuat layer ${type}:`, error);
//       }
//     };

//     loadLayer();

//     return () => {
//       cancelled = true;
//       if (activeLayer && map.hasLayer(activeLayer)) {
//         map.removeLayer(activeLayer);
//         console.log(`🧹 Layer ${type} dihapus saat unmount`);
//       }
//       setAnalysisLayer(type, null);
//     };
//   }, [map, type, setAnalysisLayer]);

//   return null;
// };

// export default AnalysisRasterLayer;

// import { useEffect, useRef } from "react";
// import { useMap } from "react-leaflet";
// import L from "leaflet";
// import parseGeoraster from "georaster";
// import GeoRasterLayer from "georaster-layer-for-leaflet";
// import type { GeoRaster } from "georaster-layer-for-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";

// type Props = {
//   blob: Blob;
//   brightness?: number;
//   id?: string; // misalnya "ndvi", "ndbi", "nddi"
// };

// const AnalysisRasterLayer: React.FC<Props> = ({
//   blob,
//   brightness = 1.5,
//   id = "analysis",
// }) => {
//   const map = useMap();
//   const layerRef = useRef<L.Layer | null>(null);

//   useEffect(() => {
//     let isMounted = true;

//     const renderAnalysisRaster = async () => {
//       try {
//         // Validasi blob
//         if (blob.size === 0) {
//           console.error("[AnalysisRasterLayer] Blob kosong");
//           return;
//         }

//         // Hapus layer original jika masih ada
//         const originalLayer = useLayerStore.getState().layers["original"];
//         if (originalLayer) {
//           map.removeLayer(originalLayer);
//           useLayerStore.getState().removeLayer("original");
//           console.log(
//             "[AnalysisRasterLayer] Layer original dihapus karena analisis aktif"
//           );
//         }

//         // Hapus layer analisis lama jika ada
//         const existingLayer = useLayerStore.getState().layers[id];
//         console.log("layer active sekarang : " + existingLayer);
//         if (existingLayer) {
//           map.removeLayer(existingLayer);
//           useLayerStore.getState().removeLayer(id);
//           console.log(`[AnalysisRasterLayer] Layer ${id} lama dihapus`);
//         }

//         const arrayBuffer = await blob.arrayBuffer();
//         const georaster = (await parseGeoraster(
//           arrayBuffer
//         )) as unknown as GeoRaster;

//         const rawBandValues = georaster.values?.[0];
//         if (!isMounted || !rawBandValues || !Array.isArray(rawBandValues)) {
//           console.error("[AnalysisRasterLayer] Band values tidak valid");
//           return;
//         }

//         let min = Infinity;
//         let max = -Infinity;
//         const noDataValue = georaster.noDataValue ?? undefined;

//         for (const row of rawBandValues) {
//           for (const val of row) {
//             if (typeof val === "number" && !isNaN(val) && val !== noDataValue) {
//               if (val < min) min = val;
//               if (val > max) max = val;
//             }
//           }
//         }

//         if (!isFinite(min) || !isFinite(max)) {
//           console.error("[AnalysisRasterLayer] Band stats tidak valid:", {
//             min,
//             max,
//           });
//           return;
//         }

//         console.log("Band stats:", { min, max });

//         const layer = new GeoRasterLayer({
//           georaster,
//           opacity: 0.9,
//           resolution: 256,
//           zIndex: 500,
//           pixelValuesToColorFn: (values) => {
//             const val = values[0];
//             if (val === null || isNaN(val)) return null;

//             const normalized = (val - min) / (max - min);
//             const scaled = Math.min(
//               255,
//               Math.max(0, normalized * 255 * brightness)
//             );

//             const red = Math.floor(scaled);
//             const green = 255 - red;
//             return `rgba(${red}, ${green}, 0, 255)`;
//           },
//         });

//         layer.addTo(map);
//         layerRef.current = layer;
//         useLayerStore.getState().setLayer(id, layer);

//         const bounds = L.latLngBounds([
//           [georaster.ymin, georaster.xmin],
//           [georaster.ymax, georaster.xmax],
//         ]);
//         map.fitBounds(bounds);

//         console.log(`[AnalysisRasterLayer] Layer ${id} berhasil ditampilkan`);

//         console.log();
//       } catch (err) {
//         console.error("[AnalysisRasterLayer] Gagal render raster:", err);
//       }
//     };

//     renderAnalysisRaster();

//     return () => {
//       isMounted = false;
//       if (layerRef.current) {
//         map.removeLayer(layerRef.current);
//         useLayerStore.getState().removeLayer(id);
//         console.log(`[AnalysisRasterLayer] Layer ${id} dihapus saat unmount`);
//       }
//     };
//   }, [blob, brightness, map, id]);

//   return null;
// };

// export default AnalysisRasterLayer;
