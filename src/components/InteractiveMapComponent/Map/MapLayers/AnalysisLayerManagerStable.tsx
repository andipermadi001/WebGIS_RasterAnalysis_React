// "use client";
// import { useEffect } from "react";
// import { useMap } from "react-leaflet";
// import parseGeoraster from "georaster";
// import GeoRasterLayer, { GeoRaster } from "georaster-layer-for-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import { fetchBlobFromCache } from "../../../../lib/fetchBlobFromCache";
// import { useLayerToggleStore } from "../../../../store/useLayerToggleStore";
// import { useAuthStore } from "../../../../store/useAuthStore";

// export default function AnalysisLayerManagerStable() {
//   const map = useMap();
//   const { rasterUser } = useAuthStore();
//   const userId = rasterUser?.userId;
//   const { showNDVI, showNDBI, showNDDI } = useLayerToggleStore();
//   const { layers, setAnalysisLayer } = useLayerStore();

//   const layerKeys: ("NDVI" | "NDBI" | "NDDI")[] = ["NDVI", "NDBI", "NDDI"];
//   const showMap = { NDVI: showNDVI, NDBI: showNDBI, NDDI: showNDDI };

//   useEffect(() => {
//     if (!map || !userId) return;

//     // buat pane khusus biar overlay selalu di atas
//     if (!map.getPane("analysisPane")) {
//       map.createPane("analysisPane");
//       map.getPane("analysisPane")!.style.zIndex = "9999";
//       map.getPane("analysisPane")!.style.pointerEvents = "none";
//     }

//     let cancelled = false;

//     (async () => {
//       for (const key of layerKeys) {
//         if (cancelled) break;

//         const visible = showMap[key];
//         const existing = layers[key];

//         if (visible) {
//           if (existing) {
//             // kalau sudah ada, cukup addTo map jika belum ada
//             if (!map.hasLayer(existing)) map.addLayer(existing);
//             // bawa selalu di atas
//             (
//               existing as L.Layer & { bringToFront?: () => void }
//             ).bringToFront?.();
//             continue;
//           }

//           // ambil blob dari cache
//           const blob = await fetchBlobFromCache(key, userId);
//           if (!blob) {
//             console.warn(`⚠️ Blob ${key} tidak ditemukan di cache`);
//             continue;
//           }

//           try {
//             const buffer = await blob.arrayBuffer();
//             const georaster = (await parseGeoraster(
//               buffer
//             )) as unknown as GeoRaster;

//             const newLayer = new GeoRasterLayer({
//               georaster,
//               opacity: 1,
//               resolution: 256,
//               pane: "analysisPane",
//             });

//             newLayer.addTo(map);
//             (
//               newLayer as L.Layer & { bringToFront?: () => void }
//             ).bringToFront?.();
//             setAnalysisLayer(key, newLayer);

//             console.log(`✅ Layer ${key} berhasil ditambahkan`);
//           } catch (err) {
//             console.error(`❌ Gagal parse layer ${key}:`, err);
//           }
//         } else {
//           // jika toggle false, hapus dari map
//           if (existing && map.hasLayer(existing)) {
//             map.removeLayer(existing);
//             console.log(`🚫 Layer ${key} disembunyikan`);
//           }
//         }
//       }
//     })();

//     return () => {
//       cancelled = true;
//       // cleanup layer yang masih ada di store
//       layerKeys.forEach((key) => {
//         const layer = layers[key];
//         if (layer && map.hasLayer(layer)) map.removeLayer(layer);
//       });
//     };
//   }, [map, userId, showNDVI, showNDBI, showNDDI, layers, setAnalysisLayer]);

//   return null;
// }

// "use client";
// import { useEffect } from "react";
// import { useMap } from "react-leaflet";
// import parseGeoraster from "georaster";
// import GeoRasterLayer, { GeoRaster } from "georaster-layer-for-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import { fetchBlobFromCache } from "../../../../lib/fetchBlobFromCache";
// import { useLayerToggleStore } from "../../../../store/useLayerToggleStore";
// import { useAuthStore } from "../../../../store/useAuthStore";

// export default function AnalysisLayerManagerStable() {
//   const map = useMap();
//   const { rasterUser } = useAuthStore();
//   const userId = rasterUser?.userId;
//   const { showNDVI, showNDBI, showNDDI } = useLayerToggleStore();
//   const { layers, setAnalysisLayer } = useLayerStore();

//   const layerKeys: ("NDVI" | "NDBI" | "NDDI")[] = ["NDVI", "NDBI", "NDDI"];
//   const showMap = { NDVI: showNDVI, NDBI: showNDBI, NDDI: showNDDI };

//   useEffect(() => {
//     if (!map || !userId) return;

//     // buat pane khusus biar overlay selalu di atas
//     if (!map.getPane("analysisPane")) {
//       map.createPane("analysisPane");
//       map.getPane("analysisPane")!.style.zIndex = "9999";
//       map.getPane("analysisPane")!.style.pointerEvents = "none";
//     }

//     let cancelled = false;

//     (async () => {
//       for (const key of layerKeys) {
//         if (cancelled) break;

//         const visible = showMap[key];
//         const existing = layers[key];

//         if (visible) {
//           if (existing) {
//             // kalau sudah ada, cukup addTo map jika belum ada
//             if (!map.hasLayer(existing)) map.addLayer(existing);
//             // bawa selalu di atas
//             (
//               existing as L.Layer & { bringToFront?: () => void }
//             ).bringToFront?.();
//             continue;
//           }

//           // ambil blob dari cache
//           const blob = await fetchBlobFromCache(key, userId);
//           if (!blob) {
//             console.warn(`⚠️ Blob ${key} tidak ditemukan di cache`);
//             continue;
//           }

//           try {
//             const buffer = await blob.arrayBuffer();
//             const georaster = (await parseGeoraster(
//               buffer
//             )) as unknown as GeoRaster;

//             const newLayer = new GeoRasterLayer({
//               georaster,
//               opacity: 1,
//               resolution: 256,
//               pane: "analysisPane",
//             });

//             newLayer.addTo(map);
//             (
//               newLayer as L.Layer & { bringToFront?: () => void }
//             ).bringToFront?.();
//             setAnalysisLayer(key, newLayer);

//             console.log(`✅ Layer ${key} berhasil ditambahkan`);
//           } catch (err) {
//             console.error(`❌ Gagal parse layer ${key}:`, err);
//           }
//         } else {
//           // jika toggle false, hapus dari map
//           if (existing && map.hasLayer(existing)) {
//             map.removeLayer(existing);
//             console.log(`🚫 Layer ${key} disembunyikan`);
//           }
//         }
//       }
//     })();

//     return () => {
//       cancelled = true;
//       // cleanup layer yang masih ada di store
//       layerKeys.forEach((key) => {
//         const layer = layers[key];
//         if (layer && map.hasLayer(layer)) map.removeLayer(layer);
//       });
//     };
//   }, [map, userId, showNDVI, showNDBI, showNDDI, layers, setAnalysisLayer]);

//   return null;
// }
