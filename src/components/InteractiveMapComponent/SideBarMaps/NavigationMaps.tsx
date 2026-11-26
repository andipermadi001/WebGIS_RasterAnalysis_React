import { motion, Variants, stagger } from "framer-motion";
import MenuItem from "./MenuItems";
import { useRasterStore } from "../../../store/rasterStore";

const dummyRasterInfo = {
  uploadedAt: "—",
  crs: 0,
  width: 0,
  height: 0,
  bandCount: 0,
  bands: [
    { band: 1, min: 0, max: 0 },
    { band: 2, min: 0, max: 0 },
    { band: 3, min: 0, max: 0 },
  ],
};

const navVariants: Variants = {
  open: {
    transition: { delayChildren: stagger(0.07, { startDelay: 0.2 }) },
  },
  closed: {
    transition: { delayChildren: stagger(0.05, { from: "last" }) },
  },
};

export default function Navigation({
  menuClicked,
  isOpen,
}: {
  menuClicked: (menuKey: string) => void;
  isOpen: boolean;
}) {
  const rasterInfo = useRasterStore((state) => state.rasterInfo);
  const info = rasterInfo ?? dummyRasterInfo;

  return (
    <motion.ul
      style={{
        ...list,
        pointerEvents: isOpen ? "auto" : "none",
      }}
      variants={navVariants}
    >
      <MenuItem>
        <div
          className="upload-raster flex items-center gap-2"
          onClick={() => menuClicked("UploadRaster")}
        >
          <i className="bi bi-upload"></i>
          <span>Analysis Your Raster</span>
        </div>
      </MenuItem>

      <MenuItem>
        <div className="card shadow-sm border-0 w-100">
          <div className="card-body">
            <h5 className="card-title mb-2 text-center">Metadata</h5>
            <p className="text-muted mb-2">Uploaded: {info.uploadedAt}</p>

            <div className="mb-2">
              <span className="badge bg-primary me-2">CRS: {info.crs}</span>
              <span className="badge bg-secondary me-2">
                Size: {info.width} × {info.height}
              </span>
              <span className="badge bg-success">Bands: {info.bandCount}</span>
            </div>

            <table className="table table-sm table-bordered mt-3 mb-0">
              <thead className="table-light">
                <tr>
                  <th>Band</th>
                  <th>Min</th>
                  <th>Max</th>
                </tr>
              </thead>
              <tbody>
                {info.bands.map((band) => (
                  <tr key={band.band}>
                    <td>Band {band.band}</td>
                    <td>{band.min.toFixed(1)}</td>
                    <td>{band.max.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </MenuItem>

      <MenuItem>
        <button className="bg-blue-500 text-white px-3 py-1 rounded">
          Custom Button
        </button>
      </MenuItem>
    </motion.ul>
  );
}

const list: React.CSSProperties = {
  listStyle: "none",
  margin: 0,
  padding: "80px 20px 20px 20px",
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  flexDirection: "column",
};
