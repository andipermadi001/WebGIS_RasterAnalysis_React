import {
  getAnalysisFromCache,
  saveAnalysisToCache,
} from "./analisisRasterCache";

export async function loadAnalysisRasterBlob(url: string): Promise<Blob> {
  const cacheKey = url;

  // Coba ambil dari cache
  const cached = await getAnalysisFromCache(cacheKey);
  if (cached) {
    return cached;
  }

  // Fetch dari server
  console.log("📡 Fetch raster analisis dari server:", url);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Gagal fetch raster analisis: ${response.statusText}`);
  }

  const blob = await response.blob();

  // Simpan ke cache
  await saveAnalysisToCache(cacheKey, blob);

  return blob;
}
