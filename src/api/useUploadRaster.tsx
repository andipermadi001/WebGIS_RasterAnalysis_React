import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import { NODE_API_URL } from "../config/api";

// Define the structure of raster data
export type RasterData = {
  _id: string;
  filename: string;
  url: string;
  createdAt: string;
  mimeType: string;
  size: number;
  userId?: string | null;
  isGuest: boolean;
  canAnalyze: boolean;
};

export const useUploadRaster = () => {
  const [loading, setLoading] = useState<boolean>(false);

  // Ambil token dari localStorage (jika login)
  const token = localStorage.getItem("token");

  // setelah upload --> kirim ke supabase
  const handleUploadRaster = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return;

      const file = files[0]; // single file
      const lower = file.name.toLowerCase();
      if (!lower.endsWith(".tif") && !lower.endsWith(".tiff")) {
        toast.error("Only .tif / .tiff files are allowed");
        return;
      }

      const formData = new FormData();
      formData.append("raster", file); // sesuai backend

      try {
        setLoading(true);
        const res = await fetch(
          `${NODE_API_URL}/api/images/upload-raster`,
          {
            method: "POST",
            body: formData,
            headers: token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {},
          }
        );

        const result = await res.json();

        if (result.success) {
          toast.success(result.message || "Raster uploaded successfully!");

          // ❗ simpan _id di localStorage kalau guest (belum login)
          if (!token) {
            localStorage.setItem("guestRasterId", result.data._id);
            console.log(result.data._id);
          }
        } else {
          toast.error(result.message || "Failed to upload raster");
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  // ✅ drag & drop untuk upload
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: handleUploadRaster,
    multiple: false, // hanya satu file,
    maxFiles: 1,
    accept: { "image/tiff": [".tif", ".tiff"] }, // hanya tif/tiff
  });

  return {
    getRootProps,
    getInputProps,
    loading,
  };
};
