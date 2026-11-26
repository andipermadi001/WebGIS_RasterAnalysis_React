import { useUploadRaster } from "../../../api/useUploadRaster";
import { useMapAnalysis } from "../../../api/useMapAnalysis";
// import type { Raster } from "../../../components/InteractiveMapComponent/Panel/Panel";
import AnalysisToggleList from "./AnalysisToogleList";
import "../../../css/spinnerLoader.css";

// type Props = {
//   setRasters: React.Dispatch<React.SetStateAction<Raster[]>>;
// };

const UploadRaster: React.FC = () => {
  const { handleUploadRaster, isLoading, analyzeRaster } = useMapAnalysis(); // ✅ tanpa argumen
  const { getRootProps, getInputProps, loading } = useUploadRaster();

  const onUpload = async (file: File) => {
    const newRaster = await handleUploadRaster(file);
    if (newRaster) {
      console.log("dapet data original raster");
      // setRasters([newRaster]); // ✅ update state di sini
      const analyzepython = await analyzeRaster(
        newRaster.url,
        newRaster.userId
      );
      console.log(analyzepython);
    }
  };

  return (
    <div className="upload-raster-content">
      <h1>Analyze Your Raster Data</h1>

      <div
        {...getRootProps()}
        className={`dropzone ${loading ? "loading" : ""}`}
      >
        <input
          {...getInputProps()}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload(file); // ✅ panggil fungsi lokal
          }}
        />
        {loading || isLoading ? (
          <div className="loader"></div>
        ) : (
          <p>Drag & drop a .tif file here, or click to select</p>
        )}
      </div>

      <AnalysisToggleList />
    </div>
  );
};

export default UploadRaster;
