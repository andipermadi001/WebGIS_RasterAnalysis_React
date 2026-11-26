import { motion } from "framer-motion";
import UploadRaster from "./UploadRaster";
// import type { Raster } from "../Map/MapsComponent"; // sesuaikan path

export type Raster = {
  userId: string;
  _id: string;
  filename: string;
  url: string;
  bounds: [[number, number], [number, number]];
};

type Props = {
  activeContent: string | null;
  setRasters: React.Dispatch<React.SetStateAction<Raster[]>>;
};

export default function Panel({ activeContent }: Props) {
  return (
    <motion.div
      key={activeContent}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={panelStyle}
    >
      <div className="panel">
        {activeContent === "UploadRaster" && <UploadRaster />}

        {activeContent === "Information" && (
          <div>
            <h2 className="text-xl font-bold">Information</h2>
            <p>Data atau tabel informasi di sini...</p>
          </div>
        )}

        {activeContent === "CustomButton" && (
          <div>
            <h2 className="text-xl font-bold">Custom Button</h2>
            <button className="bg-blue-500 text-white px-3 py-1 rounded">
              Klik Saya
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

const panelStyle: React.CSSProperties = {
  height: "auto",
  zIndex: 999,
};
