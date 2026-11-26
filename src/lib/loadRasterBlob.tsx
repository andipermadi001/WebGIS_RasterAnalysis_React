// utils/loadRasterBlob.ts
import { useUIStore } from "../store/useUIStore";
import { fetchWithProgress } from "./fetchWithProgress";
import {
  getValidRasterFromCache,
  saveRasterToCache,
  clearAllRasterCache,
} from "./rasterCache";

export async function loadRasterBlob(
  url: string,
  userId: string,
  originalRasterUser: string,
  type: "original" | "analysis",
  sourceKey: string,
  setProgress?: (v: number) => void,
  setPhase?: (phase: "fetch" | "parse" | "render" | null) => void
): Promise<Blob | null> {
  const normalizedUrl = url.replace(/\?.*$/, "");
  const cacheKey = `${type}_${sourceKey ?? normalizedUrl}`;

  console.log("🔑 cacheKey:", cacheKey, "userId:", userId);

  // --- 1️⃣ Cek cache dulu ---
  try {
    const cached = await getValidRasterFromCache(cacheKey, userId, type);
    if (cached) {
      console.log("✅ Ambil raster dari IndexedDB:", cacheKey);
      return cached;
    }
  } catch (err) {
    console.warn("[loadRasterBlob] error membaca cache:", err);
  }

  // --- 2️⃣ Hapus cache lama kalau original ---
  if (type === "original") {
    try {
      console.log("🧹 Clear old cache before fetching original");
      await clearAllRasterCache();
    } catch (err) {
      console.warn("[loadRasterBlob] gagal clear cache:", err);
    }
  }

  // --- 3️⃣ Tutup UI ---
  try {
    const ui = useUIStore.getState();
    ui.setShowPanel(false);
    await new Promise((r) => setTimeout(r, 300));
    ui.setSidebarOpen(false);
    await new Promise((r) => setTimeout(r, 200));
  } catch (err) {
    console.warn("⚠️ UI store not available:", err);
  }

  // --- 4️⃣ Fetch with progress ---
  setPhase?.("fetch");
  setProgress?.(0);

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      console.log(`[loadRasterBlob] ⏳ Attempt ${attempt} fetching ${url}`);
      const blob = await fetchWithProgress(url, setProgress ?? (() => {}));

      if (!(blob instanceof Blob)) {
        throw new Error("fetchWithProgress did not return a Blob");
      }

      console.log(
        `[loadRasterBlob] ✅ Fetch success, size: ${blob.size} bytes`
      );

      try {
        await saveRasterToCache(
          cacheKey,
          blob,
          userId,
          originalRasterUser,
          type,
          sourceKey
        );
        console.log("💾 Raster saved to cache:", cacheKey);
      } catch (saveErr) {
        console.warn("[loadRasterBlob] gagal simpan ke cache:", saveErr);
      }

      return blob;
    } catch (err) {
      console.warn(`[loadRasterBlob] ⚠️ Attempt ${attempt} failed:`, err);

      // Kalau error fatal, jangan retry
      if (String(err).includes("404") || String(err).includes("403")) break;

      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }

  console.error("[loadRasterBlob] ❌ Semua attempt gagal:", url);
  setPhase?.(null);
  setProgress?.(0);
  return null;
}
