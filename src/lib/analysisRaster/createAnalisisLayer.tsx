// // lib/analysisRaster/createAnalisisLayer.ts - SIMPLE DEBUG VERSION
// import GeoRasterLayer from "georaster-layer-for-leaflet";
// import type { GeoRaster } from "georaster-layer-for-leaflet";
// import L from "leaflet";

// export function createAnalisisLayer(
//   georaster: GeoRaster,
//   minMaxPerBand: { min: number; max: number }[],
//   brightness: number,
//   typeanalisis: string
// ): L.Layer {

//   console.log(`🎨 [CREATE LAYER] ===== DEBUG START =====`);
//   console.log(`🎨 [CREATE LAYER] Creating ${typeanalisis} layer`);
//   console.log(`🎨 [CREATE LAYER] GeoRaster:`, {
//     numberOfRasters: georaster?.numberOfRasters,
//     width: georaster?.width,
//     height: georaster?.height,
//     hasValues: !!georaster?.values,
//     xmin: georaster?.xmin,
//     xmax: georaster?.xmax,
//     ymin: georaster?.ymin,
//     ymax: georaster?.ymax
//   });
//   console.log(`🎨 [CREATE LAYER] minMaxPerBand:`, minMaxPerBand);
//   console.log(`🎨 [CREATE LAYER] brightness:`, brightness);
//   console.log(`🎨 [CREATE LAYER] typeanalisis:`, typeanalisis);

//   // Validasi dasar
//   if (!georaster) {
//     console.error(`❌ [CREATE LAYER] GeoRaster is null/undefined`);
//     return createFallbackLayer(typeanalisis);
//   }

//   if (!georaster.values || georaster.values.length === 0) {
//     console.error(`❌ [CREATE LAYER] GeoRaster values are empty`);
//     return createFallbackLayer(typeanalisis);
//   }

//   try {
//     console.log(`🎨 [CREATE LAYER] Creating GeoRasterLayer instance...`);

//     const layer = new GeoRasterLayer({
//       georaster,
//       opacity: 0.9,
//       resolution: 256,
//       pixelValuesToColorFn: ((
//         values: (number | null)[],
//         bandIndex: number,
//         x: number,
//         y: number,
//         georaster: GeoRaster
//       ) => {
//         // DEBUG: Log sample pixels
//         if (Math.random() < 0.01) {
//           console.log(`🎨 [COLOR FN] ${typeanalisis} - Band ${bandIndex}, Values:`, values);
//         }

//         if (!values || values.length === 0) {
//           return "#00000000"; // Transparent
//         }

//         // SIMPLE COLORING UNTUK DEBUG:
//         // Cuma return warna tetap berdasarkan analysis type
//         if (typeanalisis === "NDVI") {
//           return "rgb(0, 255, 0)"; // HIJAU untuk NDVI
//         } else if (typeanalisis === "NDBI") {
//           return "rgb(255, 0, 0)"; // MERAH untuk NDBI
//         } else if (typeanalisis === "NDDI") {
//           return "rgb(0, 0, 255)"; // BIRU untuk NDDI
//         }

//         // Fallback - kuning
//         return "rgb(255, 255, 0)";

//       }) as any, // Pakai any untuk bypass type checking
//     });

//     // Debug event listeners
//     layer.on('add', () => {
//       console.log(`✅ [CREATE LAYER] ${typeanalisis} layer SUCCESSFULLY ADDED to map`);
//     });

//     layer.on('remove', () => {
//       console.log(`🗑️ [CREATE LAYER] ${typeanalisis} layer REMOVED from map`);
//     });

//     layer.on('loading', () => {
//       console.log(`⏳ [CREATE LAYER] ${typeanalisis} layer loading...`);
//     });

//     layer.on('load', () => {
//       console.log(`✅ [CREATE LAYER] ${typeanalisis} layer loaded successfully`);
//     });

//     console.log(`🎨 [CREATE LAYER] ${typeanalisis} GeoRasterLayer instance created`);
//     console.log(`🎨 [CREATE LAYER] Layer type:`, layer.constructor.name);
//     console.log(`🎨 [CREATE LAYER] Has addTo:`, typeof layer.addTo === 'function');
//     console.log(`🎨 [CREATE LAYER] ===== DEBUG END =====`);

//     return layer as L.Layer;

//   } catch (error) {
//     console.error(`❌ [CREATE LAYER] Error creating ${typeanalisis} layer:`, error);

//     // Fallback ke simple layer
//     console.log(`🎨 [CREATE LAYER] Creating fallback layer for ${typeanalisis}`);
//     return createFallbackLayer(typeanalisis);
//   }
// }

// // Helper function untuk fallback layer
// function createFallbackLayer(typeanalisis: string): L.Layer {
//   console.log(`🎨 [FALLBACK] Creating fallback layer for ${typeanalisis}`);

//   const bounds = L.latLngBounds([-6.0, 106.6], [-6.4, 107.0]);

//   const color =
//     typeanalisis === "NDVI" ? "green" :
//     typeanalisis === "NDBI" ? "red" : "orange";

//   const layer = L.rectangle(bounds, {
//     color: 'black',
//     weight: 4,
//     fillColor: color,
//     fillOpacity: 0.8
//   });

//   layer.bindPopup(`
//     <div style="padding: 10px;">
//       <h3>FALLBACK LAYER: ${typeanalisis}</h3>
//       <p style="color: red;">GeoRasterLayer failed, using rectangle</p>
//       <p>Color: ${color.toUpperCase()}</p>
//     </div>
//   `);

//   return layer;
// }
