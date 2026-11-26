// src/lib/fetchBlobFromCache.ts

interface RasterCacheItem {
  cacheKey: string;
  blob: Blob | { data: number[]; type: string };
  userId: string;
  originalRasterUser?: string;
  type: string;
  sourceKey: string;
}

export async function fetchBlobFromCache(
  sourceKey: string,
  userId: string | null
): Promise<Blob | null> {
  console.log("sourcekey : " + sourceKey);
  const dbName = "RasterCacheDB";
  const storeName = "rasters";
  const cacheKeyPrefix = `analysis_${sourceKey}`;

  return new Promise<Blob | null>((resolve, reject) => {
    const openReq = indexedDB.open(dbName, 1);

    openReq.onupgradeneeded = () => {
      const db = openReq.result;
      if (!db.objectStoreNames.contains(storeName)) {
        db.createObjectStore(storeName, { keyPath: "cacheKey" });
      }
    };

    openReq.onerror = () => {
      console.error("❌ Gagal membuka IndexedDB:", openReq.error);
      reject(openReq.error);
    };

    openReq.onsuccess = () => {
      const db = openReq.result;
      const tx = db.transaction(storeName, "readonly");
      const store = tx.objectStore(storeName);
      const getAllReq = store.getAll();

      getAllReq.onsuccess = () => {
        const allData = getAllReq.result as RasterCacheItem[];
        console.log("📦 Isi IndexedDB:", allData);

        const match = allData.find(
          (item): item is RasterCacheItem =>
            item.userId === userId &&
            item.sourceKey === sourceKey &&
            item.cacheKey.startsWith(cacheKeyPrefix)
        );

        if (!match) {
          console.warn(
            `❌ Tidak menemukan blob ${sourceKey} di cache IndexedDB!`
          );
          resolve(null);
          return;
        }

        const blobData = match.blob;

        if (blobData instanceof Blob) {
          console.log(
            `✅ Berhasil ambil blob ${sourceKey} dari cache (Blob asli)`
          );
          resolve(blobData);
        } else if ("data" in blobData && "type" in blobData) {
          console.log(`⚙️ Rekonstruksi blob ${sourceKey} dari serialized data`);
          const bytes = new Uint8Array(blobData.data);
          resolve(new Blob([bytes], { type: blobData.type }));
        } else {
          console.error("❌ Format blob tidak valid:", blobData);
          resolve(null);
        }
      };

      getAllReq.onerror = () => {
        console.error("❌ Gagal membaca data dari IndexedDB:", getAllReq.error);
        reject(getAllReq.error);
      };
    };
  });
}
