import { loadRasterBlob } from "./loadRasterBlob";
import { useRasterCacheStore } from "../store/rasterCacheStore";

export type RasterInput = {
  id: string; // contoh: NDVI / NDBI / NDDI
  url: string;
  userId: string;
  originalRasterUser: string;
};

export async function preloadRasterSetSilent(rasters: RasterInput[]) {
  const { setRasterBlob } = useRasterCacheStore.getState();

  // Jalankan semua preload secara paralel
  await Promise.all(
    rasters.map(async (raster) => {
      const { id, url, userId, originalRasterUser } = raster;

      try {
        const blob = await loadRasterBlob(
          url,
          userId,
          originalRasterUser,
          "analysis",
          id
        );

        if (blob) {
          setRasterBlob(id, blob);
        } else {
          console.warn(
            `⚠️ Blob ${id} kosong (fetch gagal atau tidak ditemukan).`
          );
        }
      } catch (err) {
        console.error(`❌ Gagal preload ${id}:`, err);
      }
    })
  );

  console.log("🎯 Semua raster analysis berhasil di-preload.");
}
