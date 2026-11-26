// // components/OriginalLayer.tsx - FULL FIXED VERSION
// "use client";
// import { useMap } from "react-leaflet";
// import { useEffect, useRef } from "react";
// import L from "leaflet";
// import parseGeoraster from "georaster";

// import { useRasterStore } from "../../../../store/rasterStore";
// import { loadRasterBlob } from "../../../../lib/loadRasterBlob";
// import { parseRasterWithProgress } from "../../../../lib/parseRasterWithProgress";
// import { createGeoRasterLayer } from "../../../../lib/createGeoRasterLayer";
// import { useLayerStore } from "../../../../store/useLayerStore";

// // Extended interface untuk handle semua property yang diperlukan
// interface ExtendedGeoRaster {
//   values: number[][][];
//   mins?: number[];
//   maxs?: number[];
//   noDataValue?: number;
//   width: number;
//   height: number;
//   pixelWidth: number;
//   pixelHeight: number;
//   xmin: number;
//   xmax: number;
//   ymin: number;
//   ymax: number;
//   projection?: number;
//   numberOfRasters?: number;
// }

// export type BandStats = { band: number; min: number; max: number };

// type Props = {
//   url: string;
//   userId: string;
//   originalRasterUser: string;
//   brightness?: number;
//   setLoading?: (loading: boolean) => void;
//   setProgress?: (v: number) => void;
//   setPhase?: (phase: "fetch" | "parse" | "render" | null) => void;
//   onOriginalReady?: () => void;
// };

// const OriginalLayer: React.FC<Props> = ({
//   url,
//   userId,
//   originalRasterUser,
//   brightness = 1.5,
//   setLoading,
//   setProgress,
//   setPhase,
//   onOriginalReady,
// }) => {
//   const map = useMap();
//   const hasLoadedRef = useRef(false);

//   const setRasterInfo = useRasterStore((s) => s.setRasterInfo);
//   const { setActiveLayer } = useLayerStore(); // ✅ HAPUS: setLayer, hanya butuh setActiveLayer

//   useEffect(() => {
//     if (hasLoadedRef.current) {
//       console.log("🔴 [ORIGINAL] Already loaded, skipping");
//       return;
//     }

//     let cancelled = false;

//     const loadOriginalRaster = async () => {
//       try {
//         console.log("🔴 [ORIGINAL] STEP 1.1 - Starting load...");

//         setLoading?.(true);
//         setPhase?.("fetch");
//         setProgress?.(0);

//         // STEP 1.1: LOAD DATA ORIGINAL
//         console.log("🔴 [ORIGINAL] Fetching blob from cache...");
//         const blob = await loadRasterBlob(
//           url,
//           userId,
//           originalRasterUser,
//           "original",
//           url,
//           setProgress,
//           setPhase
//         );

//         if (!blob) {
//           throw new Error("Gagal mendapatkan raster original dari cache");
//         }

//         console.log("🔴 [ORIGINAL] Blob retrieved, parsing...");

//         setPhase?.("parse");
//         const arrayBuffer = await blob.arrayBuffer();

//         // Parse dengan type yang proper
//         const georaster = (await parseGeoraster(
//           arrayBuffer
//         )) as ExtendedGeoRaster;

//         if (!georaster || !georaster.values) {
//           throw new Error("Georaster tidak valid atau kosong");
//         }

//         console.log("🔴 [ORIGINAL] GeoRaster parsed:", {
//           bands: georaster.numberOfRasters,
//           width: georaster.width,
//           height: georaster.height,
//           bounds: {
//             xmin: georaster.xmin,
//             xmax: georaster.xmax,
//             ymin: georaster.ymin,
//             ymax: georaster.ymax,
//           },
//         });

//         // Parse bands dengan progress
//         const bands = await parseRasterWithProgress(
//           georaster,
//           setProgress,
//           setPhase
//         );

//         if (cancelled) {
//           console.log("🚫 [ORIGINAL] Operation cancelled during parsing");
//           return;
//         }

//         // STEP 1.2: CREATE LEAFLET LAYER
//         console.log("🔴 [ORIGINAL] STEP 1.2 - Creating Leaflet layer...");
//         setPhase?.("render");

//         const newLayer = createGeoRasterLayer(georaster, bands, brightness);
//         console.log("🔴 [ORIGINAL] Leaflet layer created");

//         // STEP 1.3: SET SEBAGAI ACTIVE LAYER DI STORE
//         console.log("🔴 [ORIGINAL] STEP 1.3 - Setting as active layer...");

//         // ✅ HANYA set sebagai active layer (tidak perlu setLayer lagi)
//         setActiveLayer("original", newLayer);
//         map.addLayer(newLayer);
//         console.log("🔴 [ORIGINAL] Layer set as active in store");

//         // STEP 1.4: UPDATE RASTER STORE
//         console.log("🔴 [ORIGINAL] STEP 1.4 - Updating raster store...");

//         const rasterInfo = {
//           uploadedAt: new Date().toISOString(),
//           crs: georaster.projection ?? 4326, // Default ke EPSG:4326 jika undefined
//           width: georaster.width,
//           height: georaster.height,
//           bandCount: georaster.numberOfRasters ?? bands.length,
//           bands,
//         };
//         setRasterInfo(rasterInfo);

//         // STEP 1.5: MAP VISUAL FEEDBACK
//         console.log("🔴 [ORIGINAL] STEP 1.5 - Map visual feedback...");

//         // Fit bounds ke layer
//         const bounds = L.latLngBounds([
//           [georaster.ymin, georaster.xmin],
//           [georaster.ymax, georaster.xmax],
//         ]);

//         map.fitBounds(bounds);
//         console.log("🔴 [ORIGINAL] Map fitted to layer bounds");

//         // Mark as loaded
//         hasLoadedRef.current = true;

//         console.log(
//           "✅ [ORIGINAL] STEP 1 COMPLETE - Original raster berhasil ditampilkan"
//         );
//         onOriginalReady?.();
//       } catch (error) {
//         console.error("❌ [ORIGINAL] Error memuat raster original:", error);
//       } finally {
//         if (!cancelled) {
//           setLoading?.(false);
//           setPhase?.(null);
//         }
//       }
//     };

//     // Start loading
//     loadOriginalRaster();

//     return () => {
//       cancelled = true;
//       console.log("🔴 [ORIGINAL] Cleanup");
//     };
//   }, [
//     url,
//     userId,
//     originalRasterUser,
//     brightness,
//     map,
//     setLoading,
//     setProgress,
//     setPhase,
//     setRasterInfo,
//     onOriginalReady,
//     setActiveLayer, // ✅ Hanya butuh setActiveLayer
//     // ❌ HAPUS: setLayer dari dependencies (tidak digunakan lagi)
//   ]);

//   return null;
// };

// export default OriginalLayer;

// // // components/OriginalLayer.tsx - FIXED VERSION
// // "use client";
// // import { useMap } from "react-leaflet";
// // import { useEffect, useRef } from "react";
// // import L from "leaflet";
// // import parseGeoraster from "georaster";

// // import { useRasterStore } from "../../../../store/rasterStore";
// // import { loadRasterBlob } from "../../../../lib/loadRasterBlob";
// // import { parseRasterWithProgress } from "../../../../lib/parseRasterWithProgress";
// // import { createGeoRasterLayer } from "../../../../lib/createGeoRasterLayer";
// // import { useLayerStore } from "../../../../store/useLayerStore";

// // // Extended interface untuk handle semua property yang diperlukan
// // interface ExtendedGeoRaster {
// //   values: number[][][];
// //   mins?: number[];
// //   maxs?: number[];
// //   noDataValue?: number;
// //   width: number;
// //   height: number;
// //   pixelWidth: number;
// //   pixelHeight: number;
// //   xmin: number;
// //   xmax: number;
// //   ymin: number;
// //   ymax: number;
// //   projection?: number;
// //   numberOfRasters?: number;
// // }

// // export type BandStats = { band: number; min: number; max: number };

// // type Props = {
// //   url: string;
// //   userId: string;
// //   originalRasterUser: string;
// //   brightness?: number;
// //   setLoading?: (loading: boolean) => void;
// //   setProgress?: (v: number) => void;
// //   setPhase?: (phase: "fetch" | "parse" | "render" | null) => void;
// //   onOriginalReady?: () => void;
// // };

// // const OriginalLayer: React.FC<Props> = ({
// //   url,
// //   userId,
// //   originalRasterUser,
// //   brightness = 1.5,
// //   setLoading,
// //   setProgress,
// //   setPhase,
// //   onOriginalReady,
// // }) => {
// //   const map = useMap();
// //   const hasLoadedRef = useRef(false);

// //   const setRasterInfo = useRasterStore((s) => s.setRasterInfo);
// //   const { setLayer, setActiveLayer } = useLayerStore(); // HAPUS: layerGroup

// //   useEffect(() => {
// //     if (hasLoadedRef.current) {
// //       console.log("🔴 [ORIGINAL] Already loaded, skipping");
// //       return;
// //     }

// //     let cancelled = false;

// //     const loadOriginalRaster = async () => {
// //       try {
// //         console.log("🔴 [ORIGINAL] STEP 1.1 - Starting load...");

// //         setLoading?.(true);
// //         setPhase?.("fetch");
// //         setProgress?.(0);

// //         // STEP 1.1: LOAD DATA ORIGINAL
// //         console.log("🔴 [ORIGINAL] Fetching blob from cache...");
// //         const blob = await loadRasterBlob(
// //           url,
// //           userId,
// //           originalRasterUser,
// //           "original",
// //           url,
// //           setProgress,
// //           setPhase
// //         );

// //         if (!blob) {
// //           throw new Error("Gagal mendapatkan raster original dari cache");
// //         }

// //         console.log("🔴 [ORIGINAL] Blob retrieved, parsing...");

// //         setPhase?.("parse");
// //         const arrayBuffer = await blob.arrayBuffer();

// //         // Parse dengan type yang proper
// //         const georaster = (await parseGeoraster(
// //           arrayBuffer
// //         )) as ExtendedGeoRaster;

// //         if (!georaster || !georaster.values) {
// //           throw new Error("Georaster tidak valid atau kosong");
// //         }

// //         console.log("🔴 [ORIGINAL] GeoRaster parsed:", {
// //           bands: georaster.numberOfRasters,
// //           width: georaster.width,
// //           height: georaster.height,
// //           bounds: {
// //             xmin: georaster.xmin,
// //             xmax: georaster.xmax,
// //             ymin: georaster.ymin,
// //             ymax: georaster.ymax,
// //           },
// //         });

// //         // Parse bands dengan progress
// //         const bands = await parseRasterWithProgress(
// //           georaster,
// //           setProgress,
// //           setPhase
// //         );

// //         if (cancelled) {
// //           console.log("🚫 [ORIGINAL] Operation cancelled during parsing");
// //           return;
// //         }

// //         // STEP 1.2: CREATE LEAFLET LAYER
// //         console.log("🔴 [ORIGINAL] STEP 1.2 - Creating Leaflet layer...");
// //         setPhase?.("render");

// //         const newLayer = createGeoRasterLayer(georaster, bands, brightness);
// //         console.log("🔴 [ORIGINAL] Leaflet layer created");

// //         // STEP 1.3: REGISTER KE STORE (TANPA ADD KE MAP/LayerGroup)
// //         console.log("🔴 [ORIGINAL] STEP 1.3 - Registering to store...");

// //         // HAPUS: Semua code yang berhubungan dengan layerGroup
// //         // layerGroup.clearLayers();

// //         // HANYA register ke store
// //         setLayer("original", newLayer);
// //         setActiveLayer("original"); // Set sebagai active layer

// //         console.log("🔴 [ORIGINAL] Layer registered to store");

// //         // STEP 1.4: UPDATE RASTER STORE
// //         console.log("🔴 [ORIGINAL] STEP 1.4 - Updating raster store...");

// //         const rasterInfo = {
// //           uploadedAt: new Date().toISOString(),
// //           crs: georaster.projection ?? 4326, // Default ke EPSG:4326 jika undefined
// //           width: georaster.width,
// //           height: georaster.height,
// //           bandCount: georaster.numberOfRasters ?? bands.length,
// //           bands,
// //         };
// //         setRasterInfo(rasterInfo);

// //         // STEP 1.5: MAP VISUAL FEEDBACK (optional)
// //         console.log("🔴 [ORIGINAL] STEP 1.5 - Map visual feedback...");

// //         // Fit bounds ke layer (ini masih perlu karena untuk initial view)
// //         const bounds = L.latLngBounds([
// //           [georaster.ymin, georaster.xmin],
// //           [georaster.ymax, georaster.xmax],
// //         ]);

// //         map.fitBounds(bounds);
// //         console.log("🔴 [ORIGINAL] Map fitted to layer bounds");

// //         // Mark as loaded
// //         hasLoadedRef.current = true;

// //         console.log(
// //           "✅ [ORIGINAL] STEP 1 COMPLETE - Original raster berhasil ditampilkan"
// //         );
// //         onOriginalReady?.();
// //       } catch (error) {
// //         console.error("❌ [ORIGINAL] Error memuat raster original:", error);
// //       } finally {
// //         if (!cancelled) {
// //           setLoading?.(false);
// //           setPhase?.(null);
// //         }
// //       }
// //     };

// //     // Start loading
// //     loadOriginalRaster();

// //     return () => {
// //       cancelled = true;
// //       console.log("🔴 [ORIGINAL] Cleanup");
// //     };
// //   }, [
// //     url,
// //     userId,
// //     originalRasterUser,
// //     brightness,
// //     map,
// //     setLoading,
// //     setProgress,
// //     setPhase,
// //     setRasterInfo,
// //     onOriginalReady,
// //     setLayer, // ✅ Tetap perlu untuk register layer
// //     setActiveLayer, // ✅ Tetap perlu untuk set active layer
// //     // HAPUS: layerGroup dari dependencies
// //   ]);

// //   return null;
// // };

// // export default OriginalLayer;
