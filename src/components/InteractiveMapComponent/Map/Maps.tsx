// "use client";
// import { useState } from "react";
// import {
//   LayersControl,
//   MapContainer,
//   TileLayer,
//   useMap,
//   ZoomControl,
// } from "react-leaflet";

// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// import "../../../css/spinnerLoader.css";
// import ProgressLoader from "./ProgressLoader";

// import { useAnalysisStore } from "../../../store/useAnalysisStore";
// import PreloadAnalysisLayer from "./MapLayers/preloadAnalysLayers";

// // import { useLayerToggleStore } from "../../../store/useLayerToggleStore";
// import { useAuthStore } from "../../../store/useAuthStore";
// import NDVILayerLukeSimple from "./NDVIlayerLuke";
// import NDVILegend from "./NDVILegend";
// import NDBILayerLukeSimple from "./NDBIlayerLuke";
// import { useLayerToggleStore } from "../../../store/useLayerToggleStore";

// export type Raster = {
//   userId: string;
//   _id: string;
//   filename: string;
//   url: string;
//   bounds: [[number, number], [number, number]];
// };

// type FitBoundsProps = {
//   bounds: L.LatLngBoundsExpression;
// };

// type Props = {
//   rasters: Raster[];
// };

// const FitBounds: React.FC<FitBoundsProps> = ({ bounds }) => {
//   const map = useMap();
//   React.useEffect(() => {
//     map.fitBounds(bounds);
//   }, [bounds, map]);
//   return null;
// };

// export default function Map({ rasters }: Props) {
//   const ndviUrl = useAnalysisStore((s) => s.ndviUrl);
//   const ndbiUrl = useAnalysisStore((s) => s.ndbiUrl);
//   const nddiUrl = useAnalysisStore((s) => s.nddiUrl);
//   const analysisReady = ndviUrl && ndbiUrl && nddiUrl;

//   const [isLoading] = useState(false);
//   const [progress] = useState(0);
//   const [phase] = useState<"fetch" | "parse" | "render" | null>(null);
//   // const { activeLayer } = useLayerToggleStore();
//   const { rasterUser } = useAuthStore();
//   const { showNDVI, showNDBI } = useLayerToggleStore();

//   return (
//     <>
//       {isLoading && (
//         <ProgressLoader
//           progress={progress}
//           message={
//             phase === "fetch"
//               ? "Mengunduh raster..."
//               : phase === "parse"
//               ? "Memproses data GeoTIFF..."
//               : "Menampilkan ke peta..."
//           }
//         />
//       )}

//       <MapContainer
//         center={[-6.2, 106.816666]}
//         zoom={5}
//         style={{ height: "100vh", width: "100%" }}
//         zoomControl={false}
//       >

//       </MapContainer>
//     </>
//   );
// }
