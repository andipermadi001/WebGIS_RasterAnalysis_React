// import { useAnalysisStore } from "../../store/useAnalysisStore";
// import { loadAnalysisRasterBlob } from "./loadAnalisisRasterBlob";
// import { renderRasterLayer } from "./rasterUtils";
// import L from "leaflet";

// export async function toggleAnalysisLayer(id: string, map: L.Map) {
//   const { ndviUrl, ndbiUrl, nddiUrl } = useAnalysisStore.getState();

//   console.log(ndviUrl);

//   const url =
//     id === "ndvi"
//       ? ndviUrl
//       : id === "ndbi"
//       ? ndbiUrl
//       : id === "nddi"
//       ? nddiUrl
//       : null;

//   if (!url) {
//     console.warn(`URL analisis tidak ditemukan untuk: ${id}`);
//     return;
//   }

//   // Jika belum aktif, nyalakan
//   try {
//     const blob = await loadAnalysisRasterBlob(url);
//     const layer = await renderRasterLayer({ blob, map });

//     if (!layer) {
//       console.warn(`Layer ${id} gagal dirender (hasil null)`);
//       return;
//     }

//     console.log(`✅ Layer ${id.toUpperCase()} dinyalakan`);
//   } catch (error) {
//     console.error(`Gagal menyalakan layer ${id}:`, error);
//   }
// }
