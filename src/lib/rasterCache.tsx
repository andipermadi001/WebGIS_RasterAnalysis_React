import { openDB, IDBPDatabase } from "idb";
import { useCacheStore } from "../store/useCacheStore";

const DB_NAME = "RasterCacheDB";
const STORE_NAME = "rasters";

export interface RasterEntry {
  cacheKey: string;
  blob: Blob;
  userId: string;
  originalRasterUser: string;
  type: "original" | "analysis";
  sourceKey: string;
}

/** 🔧 Koneksi IndexedDB */
export async function getDB(): Promise<IDBPDatabase> {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "cacheKey" });
      }
    },
  });
}

/** 🔍 Hash blob untuk bandingkan */
async function blobToHash(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** 💾 Simpan raster ke cache */
/** 💾 Simpan raster ke cache */
export async function saveRasterToCache(
  cacheKey: string,
  blob: Blob,
  userId: string,
  originalRasterUser: string,
  type: "original" | "analysis",
  sourceKey: string
): Promise<void> {
  const db = await getDB();

  // 🛠️ Pastikan blob bertipe benar
  let correctedBlob = blob;
  if (!blob.type || blob.type === "text/plain") {
    correctedBlob = new Blob([await blob.arrayBuffer()], {
      type: "image/tiff",
    });
    console.warn(
      `⚠️ Blob bertipe salah (${blob.type}), diperbaiki jadi image/tiff`
    );
  }

  const newHash = await blobToHash(correctedBlob);
  const existing = (await db.get(STORE_NAME, cacheKey)) as
    | RasterEntry
    | undefined;
  const oldHash = existing ? await blobToHash(existing.blob) : null;

  // Hapus analysis lama dengan sourceKey sama
  if (type === "analysis") {
    const allEntries = (await db.getAll(STORE_NAME)) as RasterEntry[];
    const txDel = db.transaction(STORE_NAME, "readwrite");
    const storeDel = txDel.objectStore(STORE_NAME);

    for (const entry of allEntries) {
      if (
        entry.type === "analysis" &&
        entry.sourceKey === sourceKey &&
        entry.cacheKey !== cacheKey
      ) {
        await storeDel.delete(entry.cacheKey);
        console.log(
          `🗑️ Hapus cache analysis lama (sourceKey sama): ${entry.cacheKey}`
        );
      }
    }
    await txDel.done;
  }

  // Simpan cache baru jika berbeda
  const tx = db.transaction(STORE_NAME, "readwrite");
  const store = tx.objectStore(STORE_NAME);

  if (!existing || oldHash !== newHash) {
    await store.put({
      cacheKey,
      blob: correctedBlob, // ✅ pastikan tipe benar
      userId,
      originalRasterUser,
      type,
      sourceKey,
    });

    console.log("♻️ Cache baru disimpan:", cacheKey);
    useCacheStore.getState().setAnalysisReady(true);
  } else {
    console.log("✅ Cache sama, tidak disimpan ulang:", cacheKey);
  }

  await tx.done;
  db.close();
}

// export async function saveRasterToCache(
//   cacheKey: string,
//   blob: Blob,
//   userId: string,
//   originalRasterUser: string,
//   type: "original" | "analysis",
//   sourceKey: string
// ): Promise<void> {
//   const db = await getDB();

//   // if (type === "original") {
//   //   console.log("🧹 File original baru → hapus semua cache lama...");
//   //   const txClear = db.transaction(STORE_NAME, "readwrite");
//   //   await txClear.objectStore(STORE_NAME).clear();
//   //   await txClear.done;
//   //   console.log("✅ Semua cache lama berhasil dihapus.");
//   // }

//   const newHash = await blobToHash(blob);
//   const existing = (await db.get(STORE_NAME, cacheKey)) as
//     | RasterEntry
//     | undefined;
//   const oldHash = existing ? await blobToHash(existing.blob) : null;

//   // Hapus analysis lama dengan sourceKey sama
//   if (type === "analysis") {
//     const allEntries = (await db.getAll(STORE_NAME)) as RasterEntry[];
//     const txDel = db.transaction(STORE_NAME, "readwrite");
//     const storeDel = txDel.objectStore(STORE_NAME);

//     for (const entry of allEntries) {
//       if (
//         entry.type === "analysis" &&
//         entry.sourceKey === sourceKey &&
//         entry.cacheKey !== cacheKey
//       ) {
//         await storeDel.delete(entry.cacheKey);
//         console.log(
//           `🗑️ Hapus cache analysis lama (sourceKey sama): ${entry.cacheKey}`
//         );
//       }
//     }
//     await txDel.done;
//   }

//   // Simpan cache baru jika berbeda
//   const tx = db.transaction(STORE_NAME, "readwrite");
//   const store = tx.objectStore(STORE_NAME);

//   if (!existing || oldHash !== newHash) {
//     await store.put({
//       cacheKey,
//       blob,
//       userId,
//       originalRasterUser,
//       type,
//       sourceKey,
//     });

//     console.log("♻️ Cache baru disimpan:", cacheKey);
//     useCacheStore.getState().setAnalysisReady(true);
//   } else {
//     console.log("✅ Cache sama, tidak disimpan ulang:", cacheKey);
//   }

//   await tx.done;
//   db.close();
// }

/** 🧠 Ambil cache dari IndexedDB */
export async function getValidRasterFromCache(
  cacheKey: string,
  userId: string,
  type?: "original" | "analysis"
): Promise<Blob | null> {
  const db = await getDB();
  const entry = (await db.get(STORE_NAME, cacheKey)) as RasterEntry | undefined;
  db.close();

  if (entry && entry.userId === userId && (!type || entry.type === type)) {
    return entry.blob;
  }

  return null;
}

/** 🧹 Hapus semua cache */
export async function clearAllRasterCache() {
  try {
    const db = await getDB();
    await db.clear(STORE_NAME);
    db.close();
    // console.log("🧹 Semua cache dihapus dari IndexedDB!");
    useCacheStore.getState().setAnalysisReady(false);
  } catch (err) {
    console.error("⚠️ Gagal menghapus semua cache:", err);
  }
}
