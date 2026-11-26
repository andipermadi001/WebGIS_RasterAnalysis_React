import { useState, useCallback } from "react";

import { toast } from "react-toastify";
import { Raster } from "../components/InteractiveMapComponent/Panel/Panel";
import { useAuthStore } from "../store/useAuthStore";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { clearAllRasterCache } from "../lib/rasterCache";
import { validateRasterBands } from "./validateRasterUpload";
import { NODE_API_URL, PYTHON_API_URL } from "../config/api";

export type BandStats = { band: number; min: number; max: number };

type MetaData = {
  crs: number;
  bandCount: number;
  bands: BandStats[];
};

export const useMapAnalysis = () => {
  const [isLoading, setIsLoading] = useState(false);
  const setRasterUser = useAuthStore.getState().setUrlOriginalRaster;

  const handleGetMetadata = (metadata: MetaData | null): void => {
    if (!metadata) {
      console.warn("⚠️ Metadata kosong atau belum tersedia.");
      return;
    }

    const { crs, bandCount, bands } = metadata;

    console.log("📊 Metadata Raster:");
    console.log(`- CRS: ${crs}`);
    console.log(`- Jumlah Band: ${bandCount}`);

    bands.forEach(({ band, min, max }) => {
      console.log(`  • Band ${band}: min=${min}, max=${max}`);
    });
  };

  const handleUploadRaster = async (file: File): Promise<Raster | null> => {
    try {
      setIsLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Silakan login terlebih dahulu untuk upload dan analisis.");
        return null;
      }

      // 🧩 Validasi raster sebelum upload
      const isValid = await validateRasterBands(file);
      if (!isValid) {
        setIsLoading(false);
        return null; // stop di sini
      }

      if (file) {
        // Hapus cache lama sebelum upload
        await clearAllRasterCache();
      }

      const formData = new FormData();
      formData.append("raster", file);

      // mulai post upload raster
      console.log("kirim file ke supabase");
      const response = await fetch(
        `${NODE_API_URL}/api/images/upload-raster`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        toast.success("Raster berhasil diupload!");

        setTimeout(() => {
          window.location.reload(); // refresh halaman
        }, 2000);

        const newRaster = result.data;

        console.log("result userId setelah upload : " + newRaster.userId);
        setRasterUser({
          url: newRaster.url,
          userId: newRaster.userId,
        });

        // ✅ Tambahkan ini:
        console.log("▶️ Jalankan preloadAnalysisLayer setelah upload...");

        const isValidBounds =
          Array.isArray(newRaster.bounds) &&
          newRaster.bounds.length === 2 &&
          newRaster.bounds.every(
            (point: number[]) =>
              Array.isArray(point) &&
              point.length === 2 &&
              point.every((coord: number) => typeof coord === "number")
          );

        return isValidBounds ? newRaster : null;
      } else {
        toast.error(result.message || "Upload gagal");
        console.error(result);
        return null;
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Unknown error";
      toast.error(errMsg);
      console.error(errMsg);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetRaster = useCallback(async (): Promise<Raster[]> => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.warn("User belum login, skip fetch raster");
      return [];
    }

    try {
      console.log("fetch original raster dari supabase");
      const res = await fetch(`${NODE_API_URL}/api/images/rasters`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        console.error("Gagal fetch raster, status:", res.status);
        return [];
      }

      const json = await res.json();
      const data = json?.data;
      console.log(data);

      if (Array.isArray(data) && data.length > 0) {
        const firstRaster = data[0];
        console.log(firstRaster);
        if (firstRaster?.url && firstRaster?.userId) {
          setRasterUser({
            url: firstRaster.url,
            userId: firstRaster.userId,
          });

          analyzeRaster(firstRaster.url, firstRaster.userId);
        } else {
          console.warn("Elemen pertama raster tidak punya url/userId");
        }

        const validRasters = data.filter(
          (raster: Raster) =>
            Array.isArray(raster.bounds) &&
            raster.bounds.length === 2 &&
            raster.bounds.every(
              (point) =>
                Array.isArray(point) &&
                point.length === 2 &&
                point.every((coord) => typeof coord === "number")
            )
        );

        return validRasters;
      } else {
        console.warn(
          "Data raster bukan array atau user belum upload file raster sama sekali"
        );
        return [];
      }
    } catch (err) {
      console.error("Error fetching rasters:", err);
      return [];
    }
  }, [setRasterUser]);

  async function analyzeRaster(url: string, userId: string) {
    try {
      console.log("kirim raster ke python buat di analisis ....");
      const response = await fetch(`${PYTHON_API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url, userId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Gagal menganalisis raster");
      }

      const result = await response.json();
      console.log("✅ Hasil Analisis dari py:", result);

      // ✅ Simpan URL ke store
      useAnalysisStore.setState({
        ndviUrl: result.ndvi_url,
        ndbiUrl: result.ndbi_url,
        nddiUrl: result.nddi_url,
      });

      // debug get analisis store
      const analysisStore = useAnalysisStore.getState();
      console.log("AnalysisStore Sudah terupdate" + analysisStore);

      return result;
    } catch (error) {
      console.error("❌ Error analisis:", error);
      toast.error("Raster yang kamu upload tidak punya cukup band");
      return null;
    }
  }

  return {
    handleUploadRaster,
    handleGetRaster,
    isLoading,
    handleGetMetadata,
    analyzeRaster,
  };
};
