import { useEffect, useRef } from "react";
import { preloadRasterSetSilent } from "../../../../lib/preloadRasterSetSilent";
import { useAnalysisStore } from "../../../../store/useAnalysisStore";
import { useAuthStore } from "../../../../store/useAuthStore";

export default function PreloadAnalysisLayer() {
  const ndviUrl = useAnalysisStore((s) => s.ndviUrl);
  const ndbiUrl = useAnalysisStore((s) => s.ndbiUrl);
  const nddiUrl = useAnalysisStore((s) => s.nddiUrl);

  const userId = useAuthStore((s) => s.rasterUser?.userId ?? "");

  const hasPreloaded = useRef(false);
  const lastUrls = useRef({ ndviUrl: "", ndbiUrl: "", nddiUrl: "" });

  useEffect(() => {
    console.group("🧩 [PreloadAnalysisLayer useEffect]");
    console.log("Current values:", { ndviUrl, ndbiUrl, nddiUrl, userId });

    // 🧱 1️⃣ Cek apakah semua URL & userId tersedia
    if (!ndviUrl || !ndbiUrl || !nddiUrl || !userId) {
      console.warn("⛔ Preload SKIPPED karena belum lengkap:", {
        ndviUrl: !!ndviUrl,
        ndbiUrl: !!ndbiUrl,
        nddiUrl: !!nddiUrl,
        userId: !!userId,
      });
      console.groupEnd();
      return;
    }

    // 🌀 2️⃣ Cek apakah URL hasil analisis baru (artinya ada upload baru)
    if (
      lastUrls.current.ndviUrl !== ndviUrl ||
      lastUrls.current.ndbiUrl !== ndbiUrl ||
      lastUrls.current.nddiUrl !== nddiUrl
    ) {
      console.log("🌀 Detected new analysis result, reset preload flag.");
      hasPreloaded.current = false;
      lastUrls.current = { ndviUrl, ndbiUrl, nddiUrl };
    } else {
      console.log("✅ URL hasil analisis sama seperti sebelumnya.");
    }

    // 🚫 3️⃣ Cegah double preload
    if (hasPreloaded.current) {
      console.warn("⚠️ Sudah pernah preload, skip ulang.");
      console.groupEnd();
      return;
    }

    // 🚀 4️⃣ Jalankan preload
    hasPreloaded.current = true;
    const uid = userId || "anonymous";
    const layers = [
      { id: "NDVI", url: ndviUrl, userId: uid, originalRasterUser: uid },
      { id: "NDBI", url: ndbiUrl, userId: uid, originalRasterUser: uid },
      { id: "NDDI", url: nddiUrl, userId: uid, originalRasterUser: uid },
    ];

    console.log("🚀 Mulai preload raster:", layers);
    preloadRasterSetSilent(layers);

    console.groupEnd();
  }, [ndviUrl, ndbiUrl, nddiUrl, userId]);

  return null;
}

// export default function PreloadAnalysisLayer() {
//   const ndviUrl = useAnalysisStore((s) => s.ndviUrl);
//   const ndbiUrl = useAnalysisStore((s) => s.ndbiUrl);
//   const nddiUrl = useAnalysisStore((s) => s.nddiUrl);

//   const userId = useAuthStore((s) => s.rasterUser?.userId ?? "");

//   const hasPreloaded = useRef(false);
//   const lastUrls = useRef({ ndviUrl: "", ndbiUrl: "", nddiUrl: "" });

//   useEffect(() => {
//     // cek apakah semua URL tersedia
//     if (!ndviUrl || !ndbiUrl || !nddiUrl || !userId) return;

//     // kalau kombinasi URL berubah (upload baru), reset flag preload
//     if (
//       lastUrls.current.ndviUrl !== ndviUrl ||
//       lastUrls.current.ndbiUrl !== ndbiUrl ||
//       lastUrls.current.nddiUrl !== nddiUrl
//     ) {
//       console.log("🌀 Detected new analysis result, reset preload flag.");
//       hasPreloaded.current = false;
//       lastUrls.current = { ndviUrl, ndbiUrl, nddiUrl };
//     }

//     // jika sudah preload, jangan jalankan lagi
//     if (hasPreloaded.current) return;

//     hasPreloaded.current = true; // tandai sudah dijalankan

//     const uid = userId || "anonymous"; // fallback
//     const layers = [
//       { id: "NDVI", url: ndviUrl, userId: uid, originalRasterUser: uid },
//       { id: "NDBI", url: ndbiUrl, userId: uid, originalRasterUser: uid },
//       { id: "NDDI", url: nddiUrl, userId: uid, originalRasterUser: uid },
//     ];

//     console.log("🚀 Preloading analysis layers:", layers);
//     preloadRasterSetSilent(layers);
//   }, [ndviUrl, ndbiUrl, nddiUrl, userId]);

//   return null;
// }
