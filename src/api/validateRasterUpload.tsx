import * as GeoTIFF from "geotiff";
import { toast } from "react-toastify";

export const validateRasterBands = async (file: File) => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const tiff = await GeoTIFF.fromArrayBuffer(arrayBuffer);
    const image = await tiff.getImage();

    const samplesPerPixel = image.getSamplesPerPixel();
    const meta = image.getFileDirectory();

    console.log("Jumlah band:", samplesPerPixel);
    console.log("Metadata:", meta);

    // Contoh validasi sederhana
    if (samplesPerPixel < 3) {
      toast.error("Raster harus memiliki minimal 3 band (Red, NIR, SWIR).");
      return false;
    }

    // Bisa juga cek nama band jika metadata mendukung
    // misal meta.BandNames.includes('B4') dst.

    return true;
  } catch (err) {
    console.error("Gagal membaca raster:", err);
    toast.error("File raster tidak valid atau rusak.");
    return false;
  }
};
