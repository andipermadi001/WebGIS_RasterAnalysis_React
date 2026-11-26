// // components/ShowAnalysisLayer.tsx - FULL FIXED VERSION
// import React, { useEffect, useRef } from "react";
// import { useMap } from "react-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import L from "leaflet";
// import { fetchBlobFromCache } from "../../../../lib/fetchBlobFromCache";
// import { toast } from "react-toastify";
// import parseGeoraster from "georaster";
// import GeoRasterLayer from "georaster-layer-for-leaflet";
// import { EnhancedGeoRaster } from "georaster-layer-for-leaflet";

// // Extended interface untuk handle mins/maxs
// interface AnalysisGeoRaster {
//   values: number[][][];
//   mins?: number[];
//   maxs?: number[];
//   noDataValue?: number;
//   width: number;
//   height: number;
//   pixelWidth: number;
//   pixelHeight: number;
//   xmin: number;
//   ymax: number;
//   projection?: number;
// }

// type ShowAnalisisProps = {
//   namaAnalisis: string | null;
//   userId: string;
//   bounds: L.LatLngBoundsExpression;
//   brightness?: number;
// };

// const ShowAnalysisLayer: React.FC<ShowAnalisisProps> = ({
//   namaAnalisis,
//   userId,
//   bounds,
//   brightness = 1.5,
// }) => {
//   const map = useMap();
//   const hasLoadedRef = useRef<string | null>(null);
//   const { setActiveLayer, clearActiveLayer } = useLayerStore();

//   useEffect(() => {
//     const analisis = namaAnalisis?.toUpperCase() as
//       | "NDVI"
//       | "NDBI"
//       | "NDDI"
//       | "original"
//       | null;

//     console.log(
//       `🔵 [ANALYSIS] Analysis: ${analisis}, Loaded: ${hasLoadedRef.current}`
//     );

//     // CHECK IF SHOULD LOAD
//     if (!analisis || analisis === "original") {
//       console.log(`🔵 [ANALYSIS] Clearing analysis layer`);

//       if (hasLoadedRef.current && hasLoadedRef.current !== "original") {
//         clearActiveLayer();
//         hasLoadedRef.current = null;
//       }
//       return;
//     }

//     // Prevent duplicate loads
//     if (hasLoadedRef.current === analisis) {
//       console.log(`🔵 [ANALYSIS] ${analisis} already loaded, skipping`);
//       return;
//     }

//     const loadAnalysisLayer = async () => {
//       try {
//         console.log(`🔵 [ANALYSIS] ===== LOADING: ${analisis} =====`);

//         // STEP 1: FETCH BLOB
//         const blob = await fetchBlobFromCache(analisis, userId);
//         if (!blob) {
//           toast.error("Blob tidak ditemukan");
//           return;
//         }

//         toast.success(`Blob ${analisis} ditemukan`);

//         // STEP 2: PROCESS BLOB KE GEORASTER
//         const arrayBuffer = await blob.arrayBuffer();

//         // FIX: Gunakan type assertion yang proper
//         const georaster = (await parseGeoraster(
//           arrayBuffer
//         )) as unknown as AnalysisGeoRaster;
//         console.log(`✅ [ANALYSIS] GeoRaster parsed successfully`);

//         // STEP 3: CALCULATE MIN/MAX - FIXED TYPE HANDLING
//         const rawBandValues = (georaster.values && georaster.values[0]) ?? [];

//         if (!Array.isArray(rawBandValues) || rawBandValues.length === 0) {
//           console.error(
//             "[AnalysisRasterLayer] No band values found in georaster"
//           );
//           return;
//         }

//         let min = Infinity;
//         let max = -Infinity;

//         // FIX: Handle mins/maxs dengan optional chaining
//         if (
//           Array.isArray(georaster.mins) &&
//           Array.isArray(georaster.maxs) &&
//           georaster.mins.length > 0 &&
//           georaster.maxs.length > 0
//         ) {
//           min = georaster.mins[0];
//           max = georaster.maxs[0];
//           console.log("Band stats from georaster metadata:", { min, max });
//         }

//         const noDataValue = georaster.noDataValue;

//         // Hitung min/max dari data aktual
//         for (const row of rawBandValues) {
//           if (!Array.isArray(row)) continue;
//           for (const val of row) {
//             if (typeof val === "number" && !isNaN(val)) {
//               if (noDataValue !== undefined && val === noDataValue) continue;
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

//         console.log("Final band stats:", { min, max });

//         // STEP 4: BUAT GEORASTER LAYER
//         const analisisLayer = new GeoRasterLayer({
//           georaster: georaster as EnhancedGeoRaster,
//           opacity: 1.0,
//           resolution: 256,
//           pixelValuesToColorFn: (values) => {
//             const val = values[0];
//             if (val === null || isNaN(val)) return null;
//             if (noDataValue !== undefined && val === noDataValue) return null;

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

//         console.log("GeoRasterLayer created:", analisisLayer);

//         // STEP 5: SET SEBAGAI ACTIVE LAYER DI STORE
//         setActiveLayer(analisis, analisisLayer);
//         hasLoadedRef.current = analisis;

//         console.log(
//           `✅ [ANALYSIS] ${analisis} LAYER SUCCESSFULLY LOADED AND SET AS ACTIVE`
//         );
//       } catch (error) {
//         console.error(`❌ [ANALYSIS] Error loading ${analisis}:`, error);
//         toast.error(`Gagal memuat layer ${analisis}`);
//         hasLoadedRef.current = null;
//         clearActiveLayer();
//       }
//     };

//     loadAnalysisLayer();

//     return () => {
//       console.log(`🔵 [ANALYSIS] Cleanup for: ${analisis}`);
//     };
//   }, [
//     namaAnalisis,
//     userId,
//     map,
//     setActiveLayer,
//     clearActiveLayer,
//     bounds,
//     brightness,
//   ]);

//   return null;
// };

// export default ShowAnalysisLayer;

// // components/ShowAnalysisLayer.tsx - FIXED VERSION
// import React, { useEffect, useRef } from "react";

// import { useLayerStore } from "../../../../store/useLayerStore";
// import L from "leaflet";
// import { fetchBlobFromCache } from "../../../../lib/fetchBlobFromCache";
// import { toast } from "react-toastify";
// import parseGeoraster, { ParsedGeoRaster } from "georaster";
// import GeoRasterLayer from "georaster-layer-for-leaflet";
// import { EnhancedGeoRaster } from "georaster-layer-for-leaflet";

// type ShowAnalisisProps = {
//   namaAnalisis: string | null;
//   userId: string;
//   bounds: L.LatLngBoundsExpression;
//   brightness?: number;
// };

// const ShowAnalysisLayer: React.FC<ShowAnalisisProps> = ({
//   namaAnalisis,
//   userId,
//   brightness = 1.5,
// }) => {
//   const hasLoadedRef = useRef<string | null>(null);

//   // HAPUS: currentLayerRef karena LayerManager yang handle
//   const { setLayer, setActiveLayer } = useLayerStore(); // HAPUS: layerGroup

//   useEffect(() => {
//     const analisis = namaAnalisis?.toUpperCase() as
//       | "NDVI"
//       | "NDBI"
//       | "NDDI"
//       | "original"
//       | null;

//     console.log(
//       `🔵 [ANALYSIS] Analysis: ${analisis}, Loaded: ${hasLoadedRef.current}`
//     );

//     // CHECK IF SHOULD LOAD
//     if (!analisis || analisis === "original") {
//       console.log(`🔵 [ANALYSIS] Clearing analysis layer`);

//       // HAPUS: Semua code yang remove layer dari map
//       // Biarkan LayerManager yang handle

//       // Reset state
//       if (hasLoadedRef.current && hasLoadedRef.current !== "original") {
//         setActiveLayer("original"); // Kembali ke original
//         hasLoadedRef.current = null;
//       }
//       return;
//     }

//     // Prevent duplicate loads
//     if (hasLoadedRef.current === analisis) {
//       console.log(`🔵 [ANALYSIS] ${analisis} already loaded, skipping`);
//       return;
//     }

//     const loadAnalysisLayer = async () => {
//       try {
//         console.log(`🔵 [ANALYSIS] Loading: ${analisis}`);

//         const blob = await fetchBlobFromCache(analisis, userId);
//         if (!blob) {
//           toast.error("Blob tidak ditemukan");
//           return;
//         }

//         // Process georaster
//         const arrayBuffer = await blob.arrayBuffer();
//         const georaster: ParsedGeoRaster = await parseGeoraster(arrayBuffer);
//         console.log(`✅ [ANALYSIS] GeoRaster parsed`);

//         const rawBandValues = (georaster.values && georaster.values[0]) ?? [];
//         if (!Array.isArray(rawBandValues) || rawBandValues.length === 0) {
//           console.error("[AnalysisRasterLayer] No band values found");
//           return;
//         }

//         let min = Infinity;
//         let max = -Infinity;

//         if (
//           georaster.mins?.[0] !== undefined &&
//           georaster.maxs?.[0] !== undefined
//         ) {
//           min = georaster.mins[0];
//           max = georaster.maxs[0];
//           console.log("Band stats from metadata:", { min, max });
//         }

//         const noDataValue = georaster.noDataValue;

//         // Calculate min/max
//         for (const row of rawBandValues) {
//           if (!Array.isArray(row)) continue;
//           for (const val of row) {
//             if (typeof val === "number" && !isNaN(val)) {
//               if (noDataValue !== undefined && val === noDataValue) continue;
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

//         console.log("Final band stats:", { min, max });

//         // Create layer (TANPA add ke map)
//         const analisisLayer = new GeoRasterLayer({
//           georaster: georaster as EnhancedGeoRaster,
//           opacity: 1.0,
//           resolution: 256,

//           pixelValuesToColorFn: (values) => {
//             const val = values[0];
//             if (val === null || isNaN(val)) return null;
//             if (noDataValue !== undefined && val === noDataValue) return null;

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

//         // FIXED: Hanya register layer ke store, biarkan LayerManager yang handle display
//         setLayer(analisis, analisisLayer);
//         setActiveLayer(analisis); // Ini akan trigger LayerManager untuk show layer ini
//         hasLoadedRef.current = analisis;

//         console.log(`✅ [ANALYSIS] ${analisis} REGISTERED TO STORE`);
//       } catch (error) {
//         console.error(`❌ [ANALYSIS] Error loading ${analisis}:`, error);
//         toast.error(`Gagal memuat layer ${analisis}`);
//         hasLoadedRef.current = null;
//       }
//     };

//     loadAnalysisLayer();

//     return () => {
//       console.log(`🔵 [ANALYSIS] Cleanup for: ${analisis}`);
//     };
//   }, [namaAnalisis, userId, setLayer, setActiveLayer, brightness]);

//   return null;
// };

// export default ShowAnalysisLayer;

// // components/ShowAnalysisLayer.tsx - FIXED VERSION
// import React, { useEffect, useRef } from "react";
// import { useMap } from "react-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import L from "leaflet";
// import { fetchBlobFromCache } from "../../../../lib/fetchBlobFromCache";
// import { toast } from "react-toastify";
// import parseGeoraster from "georaster";
// import GeoRasterLayer, { GeoRaster } from "georaster-layer-for-leaflet";

// type ShowAnalisisProps = {
//   namaAnalisis: string | null;
//   userId: string;
//   bounds: L.LatLngBoundsExpression;
//   brightness?: number;
// };

// const ShowAnalysisLayer: React.FC<ShowAnalisisProps> = ({
//   namaAnalisis,
//   userId,
//   bounds,
//   brightness = 1.5,
// }) => {
//   const map = useMap();
//   const hasLoadedRef = useRef<string | null>(null);
//   const currentLayerRef = useRef<L.Layer | null>(null);

//   const { setLayer, setActiveLayer, layerGroup } = useLayerStore();

//   useEffect(() => {
//     const analisis = namaAnalisis?.toUpperCase() as
//       | "NDVI"
//       | "NDBI"
//       | "NDDI"
//       | "original"
//       | null;

//     console.log(`🔵 [ANALYSIS] ===== NEW RENDER =====`);
//     console.log(`🔵 [ANALYSIS] Prop received: ${analisis}`);
//     console.log(`🔵 [ANALYSIS] LayerGroup available: ${!!layerGroup}`);
//     console.log(`🔵 [ANALYSIS] Map center:`, map.getCenter());
//     console.log(`🔵 [ANALYSIS] Map zoom:`, map.getZoom());

//     // CHECK IF SHOULD LOAD
//     if (!analisis || analisis === "original") {
//       console.log(`🔵 [ANALYSIS] Skipping - no analysis or original selected`);

//       // Clear previous analysis layer
//       if (currentLayerRef.current) {
//         console.log(`🔵 [ANALYSIS] Removing previous analysis layer from map`);
//         if (map.hasLayer(currentLayerRef.current)) {
//           map.removeLayer(currentLayerRef.current);
//         }
//         currentLayerRef.current = null;
//       }

//       // Clear from LayerGroup
//       if (layerGroup) {
//         layerGroup.clearLayers();
//         console.log(`🔵 [ANALYSIS] LayerGroup cleared`);
//       }

//       if (hasLoadedRef.current && hasLoadedRef.current !== "original") {
//         setActiveLayer(null);
//         hasLoadedRef.current = null;
//       }
//       return;
//     }

//     // Prevent duplicate loads
//     if (hasLoadedRef.current === analisis) {
//       console.log(`🔵 [ANALYSIS] ${analisis} already loaded, skipping`);
//       return;
//     }

//     const loadAnalysisLayer = async () => {
//       try {
//         console.log(`🔵 [ANALYSIS] ===== STARTING LOAD FOR: ${analisis} =====`);

//         // FIX 1: TUNGGU SEBENTAR UNTUK PASTIKAN SEMUA READY
//         await new Promise((resolve) => setTimeout(resolve, 100));

//         // FIX 2: FORCE MAP REFRESH SEBELUM ADD LAYER
//         map.invalidateSize();

//         // STEP 1: BUAT SIMPLE TEST LAYER DULU
//         console.log(`🔵 [ANALYSIS] STEP 1 - Creating SIMPLE TEST LAYER`);

//         // Buat bounds yang visible di area Jakarta
//         const testBounds = bounds;

//         // Mulai ambil data
//         // 1. Ambil blob
//         const blob = await fetchBlobFromCache(analisis, userId);

//         console.log(blob);

//         if (!blob) {
//           toast.error("Blob tidak ditemukan");
//           return;
//         }

//         toast.success("blob ditemukan");

//         // 2. proses blob tersebut
//         const arrayBuffer = await blob.arrayBuffer();
//         console.log(arrayBuffer);

//         // 3. blob ke gepraster
//         let georaster;
//         try {
//           georaster = (await parseGeoraster(
//             arrayBuffer
//           )) as unknown as GeoRaster;
//           console.log(`✅ [ANALYSIS] GeoRaster parsed successfully`);
//         } catch (parseError) {
//           console.error(`❌ [ANALYSIS] Error parsing georaster:`, parseError);
//           throw parseError;
//         }

//         // set min max dlu
//         const rawBandValues = (georaster.values && georaster.values[0]) ?? [];
//         console.log(rawBandValues);

//         if (!Array.isArray(rawBandValues) || rawBandValues.length === 0) {
//           console.error(
//             "[AnalysisRasterLayer] No band values found in georaster:",
//             {
//               rawBandValues,
//             }
//           );
//           return;
//         }

//         let min = Infinity;
//         let max = -Infinity;

//         // Cek apakah georaster memiliki mins dan maxs
//         if (
//           georaster.mins &&
//           georaster.mins.length > 0 &&
//           georaster.maxs &&
//           georaster.maxs.length > 0
//         ) {
//           min = georaster.mins[0]; // band pertama
//           max = georaster.maxs[0]; // band pertama

//           console.log("Band stats from georaster metadata:", { min, max });
//         }

//         const noDataValue = georaster.noDataValue ?? undefined;

//         for (const row of rawBandValues) {
//           if (!Array.isArray(row)) continue;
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

//         const analisisLayer = new GeoRasterLayer({
//           georaster,
//           opacity: 1.0,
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

//         console.log("1️⃣", analisisLayer);

//         // const testLayer = L.rectangle(testBounds, {
//         //   color: "blue",
//         //   weight: 4,
//         //   fillColor:
//         //     analisis === "NDVI"
//         //       ? "green"
//         //       : analisis === "NDBI"
//         //       ? "red"
//         //       : "orange",
//         //   fillOpacity: 0.7,
//         //   opacity: 1.0,
//         // });

//         // Tambahkan popup untuk identifikasi
//         analisisLayer.bindPopup(`
//           <div style="padding: 10px;">
//             <h3>TEST LAYER: ${analisis}</h3>
//             <p>Ini adalah test layer sederhana</p>
//             <p>Bounds: ${testBounds.toString()}</p>
//             <p>Timestamp: ${new Date().toLocaleTimeString()}</p>
//           </div>
//         `);

//         console.log(`🔵 [ANALYSIS] Test layer created:`, analisisLayer);
//         console.log(`🔵 [ANALYSIS] Test bounds:`, testBounds);

//         // STEP 2: CLEAR EXISTING LAYERS
//         console.log(`🔵 [ANALYSIS] STEP 2 - Clearing existing layers`);

//         // Clear dari map langsung
//         if (currentLayerRef.current) {
//           if (map.hasLayer(currentLayerRef.current)) {
//             map.removeLayer(currentLayerRef.current);
//             console.log(`🔵 [ANALYSIS] Removed previous layer from map`);
//           }
//           currentLayerRef.current = null;
//         }

//         // Clear dari LayerGroup
//         if (layerGroup) {
//           layerGroup.clearLayers();
//           console.log(`🔵 [ANALYSIS] LayerGroup cleared`);
//         }

//         // FIX 3: TUNGGU SETELAH CLEAR
//         await new Promise((resolve) => setTimeout(resolve, 50));

//         // STEP 3: ADD TEST LAYER KE MAP
//         console.log(`🔵 [ANALYSIS] STEP 3 - Adding test layer to map`);

//         // Method A: Add langsung ke map
//         console.log(`🔵 [ANALYSIS] Method A - Adding directly to map`);
//         analisisLayer.addTo(map);
//         currentLayerRef.current = analisisLayer;

//         // FIX 4: FORCE REDRAW SETELAH ADD LAYER
//         setTimeout(() => {
//           map.invalidateSize();
//         }, 100);

//         // Method B: Add ke LayerGroup juga
//         if (layerGroup) {
//           console.log(`🔵 [ANALYSIS] Method B - Adding to LayerGroup`);
//           layerGroup.addLayer(analisisLayer);
//         }

//         // STEP 4: VERIFY LAYER IS IN MAP
//         console.log(`🔵 [ANALYSIS] STEP 4 - Verifying layer visibility`);

//         // FIX 5: CHECK LAYER VISIBILITY SETELAH DELAY
//         setTimeout(() => {
//           const isInMap = map.hasLayer(analisisLayer);
//           const isInGroup = layerGroup
//             ? layerGroup.getLayers().includes(analisisLayer)
//             : false;
//           const totalMapLayers = Object.keys(map.hasLayer).length;

//           console.log(`🔵 [ANALYSIS] Layer in map: ${isInMap}`);
//           console.log(`🔵 [ANALYSIS] Layer in group: ${isInGroup}`);
//           console.log(`🔵 [ANALYSIS] Total layers in map: ${totalMapLayers}`);
//           console.log(`🔵 [ANALYSIS] Map bounds:`, map.getBounds());

//           // FIX 6: JIKA LAYER TIDAK MUNCUL, FORCE RE-ADD
//           if (!isInMap) {
//             console.warn(`⚠️ [ANALYSIS] Layer not in map, forcing re-add`);
//             map.removeLayer(analisisLayer);
//             analisisLayer.addTo(map);

//             // Double check
//             setTimeout(() => {
//               console.log(
//                 `🔵 [ANALYSIS] After force re-add - in map:`,
//                 map.hasLayer(analisisLayer)
//               );
//             }, 100);
//           }
//         }, 200);

//         // STEP 5: FIT MAP TO TEST LAYER BOUNDS
//         console.log(`🔵 [ANALYSIS] STEP 5 - Fitting map to test bounds`);

//         // FIX 7: FIT BOUNDS DENGAN DELAY
//         setTimeout(() => {
//           map.fitBounds(testBounds);
//           console.log(`🔵 [ANALYSIS] Map fitted to test bounds`);
//         }, 300);

//         // STEP 6: UPDATE STORE
//         console.log(`🔵 [ANALYSIS] STEP 6 - Updating store`);
//         setActiveLayer(analisis);
//         setLayer(analisis, analisisLayer);

//         // Track what's loaded
//         hasLoadedRef.current = analisis;

//         console.log(
//           `✅ [ANALYSIS] ===== TEST LAYER SUCCESSFULLY DISPLAYED =====`
//         );
//         console.log(
//           `✅ [ANALYSIS] You should see a ${
//             analisis === "NDVI"
//               ? "GREEN"
//               : analisis === "NDBI"
//               ? "RED"
//               : "ORANGE"
//           } rectangle on the map!`
//         );
//       } catch (error) {
//         console.log(`❌ [ANALYSIS] Error loading ${analisis}:`, error);

//         // Reset state jika error
//         if (hasLoadedRef.current === analisis) {
//           hasLoadedRef.current = null;
//         }
//       }
//     };

//     // Start loading
//     loadAnalysisLayer();

//     return () => {
//       console.log(`🔵 [ANALYSIS] Cleanup for: ${analisis}`);
//     };
//   }, [
//     namaAnalisis,
//     userId,
//     map,
//     setLayer,
//     setActiveLayer,
//     layerGroup,
//     bounds,
//     brightness,
//   ]);

//   return null;
// };

// export default ShowAnalysisLayer;

// // components/ShowAnalysisLayer.tsx - FIXED VERSION
// import React, { useEffect, useRef } from "react";
// import { useMap } from "react-leaflet";
// import { useLayerStore } from "../../../../store/useLayerStore";
// import L from "leaflet";

// type ShowAnalisisProps = {
//   namaAnalisis: string | null;
//   userId: string;
// };

// const ShowAnalysisLayer: React.FC<ShowAnalisisProps> = ({
//   namaAnalisis,
//   userId,
// }) => {
//   const map = useMap();
//   const hasLoadedRef = useRef<string | null>(null);
//   const currentLayerRef = useRef<L.Layer | null>(null);

//   const { setLayer, setActiveLayer, layerGroup } = useLayerStore();

//   useEffect(() => {
//     const analisis = namaAnalisis?.toUpperCase() as
//       | "NDVI"
//       | "NDBI"
//       | "NDDI"
//       | "original"
//       | null;

//     console.log(`🔵 [ANALYSIS] ===== NEW RENDER =====`);
//     console.log(`🔵 [ANALYSIS] Prop received: ${analisis}`);
//     console.log(`🔵 [ANALYSIS] LayerGroup available: ${!!layerGroup}`);
//     console.log(`🔵 [ANALYSIS] Map center:`, map.getCenter());
//     console.log(`🔵 [ANALYSIS] Map zoom:`, map.getZoom());

//     // CHECK IF SHOULD LOAD
//     if (!analisis || analisis === "original") {
//       console.log(`🔵 [ANALYSIS] Skipping - no analysis or original selected`);

//       // Clear previous analysis layer
//       if (currentLayerRef.current) {
//         console.log(`🔵 [ANALYSIS] Removing previous analysis layer from map`);
//         if (map.hasLayer(currentLayerRef.current)) {
//           map.removeLayer(currentLayerRef.current);
//         }
//         currentLayerRef.current = null;
//       }

//       // Clear from LayerGroup
//       if (layerGroup) {
//         layerGroup.clearLayers();
//         console.log(`🔵 [ANALYSIS] LayerGroup cleared`);
//       }

//       if (hasLoadedRef.current && hasLoadedRef.current !== "original") {
//         setActiveLayer(null);
//         hasLoadedRef.current = null;
//       }
//       return;
//     }

//     // Prevent duplicate loads
//     if (hasLoadedRef.current === analisis) {
//       console.log(`🔵 [ANALYSIS] ${analisis} already loaded, skipping`);
//       return;
//     }

//     const loadAnalysisLayer = async () => {
//       try {
//         console.log(`🔵 [ANALYSIS] ===== STARTING LOAD FOR: ${analisis} =====`);

//         // FIX 1: TUNGGU SEBENTAR UNTUK PASTIKAN SEMUA READY
//         await new Promise((resolve) => setTimeout(resolve, 100));

//         // FIX 2: FORCE MAP REFRESH SEBELUM ADD LAYER
//         map.invalidateSize();

//         // STEP 1: BUAT SIMPLE TEST LAYER DULU
//         console.log(`🔵 [ANALYSIS] STEP 1 - Creating SIMPLE TEST LAYER`);

//         // Buat bounds yang visible di area Jakarta
//         const testBounds = L.latLngBounds(
//           [-6.0, 106.6], // NW
//           [-6.4, 107.0] // SE
//         );

//         const testLayer = L.rectangle(testBounds, {
//           color: "blue",
//           weight: 4,
//           fillColor:
//             analisis === "NDVI"
//               ? "green"
//               : analisis === "NDBI"
//               ? "red"
//               : "orange",
//           fillOpacity: 0.7,
//           opacity: 1.0,
//         });

//         // Tambahkan popup untuk identifikasi
//         testLayer.bindPopup(`
//           <div style="padding: 10px;">
//             <h3>TEST LAYER: ${analisis}</h3>
//             <p>Ini adalah test layer sederhana</p>
//             <p>Bounds: ${testBounds.toString()}</p>
//             <p>Timestamp: ${new Date().toLocaleTimeString()}</p>
//           </div>
//         `);

//         console.log(`🔵 [ANALYSIS] Test layer created:`, testLayer);
//         console.log(`🔵 [ANALYSIS] Test bounds:`, testBounds);

//         // STEP 2: CLEAR EXISTING LAYERS
//         console.log(`🔵 [ANALYSIS] STEP 2 - Clearing existing layers`);

//         // Clear dari map langsung
//         if (currentLayerRef.current) {
//           if (map.hasLayer(currentLayerRef.current)) {
//             map.removeLayer(currentLayerRef.current);
//             console.log(`🔵 [ANALYSIS] Removed previous layer from map`);
//           }
//           currentLayerRef.current = null;
//         }

//         // Clear dari LayerGroup
//         if (layerGroup) {
//           layerGroup.clearLayers();
//           console.log(`🔵 [ANALYSIS] LayerGroup cleared`);
//         }

//         // FIX 3: TUNGGU SETELAH CLEAR
//         await new Promise((resolve) => setTimeout(resolve, 50));

//         // STEP 3: ADD TEST LAYER KE MAP
//         console.log(`🔵 [ANALYSIS] STEP 3 - Adding test layer to map`);

//         // Method A: Add langsung ke map
//         console.log(`🔵 [ANALYSIS] Method A - Adding directly to map`);
//         testLayer.addTo(map);
//         currentLayerRef.current = testLayer;

//         // FIX 4: FORCE REDRAW SETELAH ADD LAYER
//         setTimeout(() => {
//           map.invalidateSize();
//         }, 100);

//         // Method B: Add ke LayerGroup juga
//         if (layerGroup) {
//           console.log(`🔵 [ANALYSIS] Method B - Adding to LayerGroup`);
//           layerGroup.addLayer(testLayer);
//         }

//         // STEP 4: VERIFY LAYER IS IN MAP
//         console.log(`🔵 [ANALYSIS] STEP 4 - Verifying layer visibility`);

//         // FIX 5: CHECK LAYER VISIBILITY SETELAH DELAY
//         setTimeout(() => {
//           const isInMap = map.hasLayer(testLayer);
//           const isInGroup = layerGroup
//             ? layerGroup.getLayers().includes(testLayer)
//             : false;
//           const totalMapLayers = Object.keys(map.hasLayer).length;

//           console.log(`🔵 [ANALYSIS] Layer in map: ${isInMap}`);
//           console.log(`🔵 [ANALYSIS] Layer in group: ${isInGroup}`);
//           console.log(`🔵 [ANALYSIS] Total layers in map: ${totalMapLayers}`);
//           console.log(`🔵 [ANALYSIS] Map bounds:`, map.getBounds());

//           // FIX 6: JIKA LAYER TIDAK MUNCUL, FORCE RE-ADD
//           if (!isInMap) {
//             console.warn(`⚠️ [ANALYSIS] Layer not in map, forcing re-add`);
//             map.removeLayer(testLayer);
//             testLayer.addTo(map);

//             // Double check
//             setTimeout(() => {
//               console.log(
//                 `🔵 [ANALYSIS] After force re-add - in map:`,
//                 map.hasLayer(testLayer)
//               );
//             }, 100);
//           }
//         }, 200);

//         // STEP 5: FIT MAP TO TEST LAYER BOUNDS
//         console.log(`🔵 [ANALYSIS] STEP 5 - Fitting map to test bounds`);

//         // FIX 7: FIT BOUNDS DENGAN DELAY
//         setTimeout(() => {
//           map.fitBounds(testBounds);
//           console.log(`🔵 [ANALYSIS] Map fitted to test bounds`);
//         }, 300);

//         // STEP 6: UPDATE STORE
//         console.log(`🔵 [ANALYSIS] STEP 6 - Updating store`);
//         setActiveLayer(analisis);
//         setLayer(analisis, testLayer);

//         // Track what's loaded
//         hasLoadedRef.current = analisis;

//         console.log(
//           `✅ [ANALYSIS] ===== TEST LAYER SUCCESSFULLY DISPLAYED =====`
//         );
//         console.log(
//           `✅ [ANALYSIS] You should see a ${
//             analisis === "NDVI"
//               ? "GREEN"
//               : analisis === "NDBI"
//               ? "RED"
//               : "ORANGE"
//           } rectangle on the map!`
//         );
//       } catch (error) {
//         console.log(`❌ [ANALYSIS] Error loading ${analisis}:`, error);

//         // Reset state jika error
//         if (hasLoadedRef.current === analisis) {
//           hasLoadedRef.current = null;
//         }
//       }
//     };

//     // Start loading
//     loadAnalysisLayer();

//     return () => {
//       console.log(`🔵 [ANALYSIS] Cleanup for: ${analisis}`);
//     };
//   }, [namaAnalisis, userId, map, setLayer, setActiveLayer, layerGroup]);

//   return null;
// };

// export default ShowAnalysisLayer;
