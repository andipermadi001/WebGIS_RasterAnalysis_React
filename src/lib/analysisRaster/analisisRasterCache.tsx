import { openDB } from "idb";

const DB_NAME = "RasterCache";
const STORE_NAME = "analysis-rasters";
const TTL_MS = 1 * 60 * 60 * 1000; // 1 jam

export const getAnalysisDB = () =>
  openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });

export const saveAnalysisToCache = async (key: string, blob: Blob) => {
  const db = await getAnalysisDB();
  const entry = {
    blob,
    cachedAt: Date.now(),
  };
  await db.put(STORE_NAME, entry, key);
  console.log("[Cache] Simpan raster analisis:", key);
};

export const getAnalysisFromCache = async (
  key: string
): Promise<Blob | null> => {
  const db = await getAnalysisDB();
  const entry = await db.get(STORE_NAME, key);

  if (entry && Date.now() - entry.cachedAt < TTL_MS) {
    console.log("✅ Ambil raster analisis dari cache:", key);
    return entry.blob;
  }

  return null;
};

export const deleteAllAnalysisCache = async () => {
  const db = await getAnalysisDB();
  const keys = await db.getAllKeys(STORE_NAME);
  for (const key of keys) {
    await db.delete(STORE_NAME, key);
  }
  console.log("🧹 Semua cache raster analisis dihapus");
};
