// 2️⃣ Array raster demo
// const rasterUrls: RasterDemo[] = [
//   {
//     url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68d67c23e13bd6f1d188901c_ndbi_1760697172071-Sentinel2_TrueColor_2024_test_b1-b12.tif",
//     id: "ndbi",
//     name: "Raster NDBI",
//     color: "ndbi",
//   },
//   {
//     url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68d645365fd6507fc4fe8665_nddi_1761488480850-Sentinel2_TrueColor_2024_test_b1-b12.tif",
//     id: "nddi",
//     name: "Raster NDDI",
//     color: "nddi",
//   },
//   {
//     url: "https://fuotzgmbrrdjizbgqsuk.supabase.co/storage/v1/object/public/DemoLayers/68f0a391bbdb153b2651f6b3_ndvi_1760604568044-Sentinel2_TrueColor_2024_test_b1-b12.tif",
//     id: "ndvi",
//     name: "Raster NDVI",
//     color: "ndvi",
//   },
// ];

// "use client";
// import { useState, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "motion/react";
// import Navigation from "../components/InteractiveMapComponent/SideBarMaps/NavigationMaps";
// import MenuToggle from "../components/InteractiveMapComponent/SideBarMaps/MenuToogle";
// import SidebarBackground from "../components/InteractiveMapComponent/SideBarMaps/SidebarBackground";
// import Map from "../components/InteractiveMapComponent/Map/Maps";
// import Panel from "../components/InteractiveMapComponent/Panel/Panel";
// import { useDimensions } from "../hooks/useDimension";
// import { useMapAnalysis } from "../api/useMapAnalysis";
// import { Raster } from "../components/InteractiveMapComponent/Map/Maps";
// import "../css/panelAnalysis.css";
// import { useUIStore, usePanelStore } from "../store/useUIStore";
// import { useActiveLayerStore } from "../store/useActiveLayerStore";
// // import { useAuthStore } from "../store/useAuthStore";

// export default function InteractiveMapPage() {
//   // store global
//   const { isSidebarOpen, setSidebarOpen, showPanel, setShowPanel } =
//     useUIStore();

//   const { activeContentPanel, closePanel, openPanel } = usePanelStore();
//   const { activeLayer } = useActiveLayerStore();
//   // const [activeContentPanel, setActiveContentPanel] = useState<string | null>(
//   //   null
//   // );
//   const [rasters, setRasters] = useState<Raster[]>([]);

//   const containerRef = useRef<HTMLDivElement>(null);
//   const { height } = useDimensions(containerRef);
//   const { handleGetRaster } = useMapAnalysis();

//   const handleContentPanel = (menuKey: string) => {
//     if (activeContentPanel === menuKey) {
//       setShowPanel(false);
//       closePanel();
//     } else {
//       openPanel(menuKey);
//       setShowPanel(true);
//     }
//   };

//   // useEffect(() => {
//   //   setSidebarOpen(true);
//   // }, [setSidebarOpen]);

//   // ini saat pertama app dibuka,
//   useEffect(() => {
//     const fetchRasters = async () => {
//       const data = await handleGetRaster();

//       setRasters(data);
//       console.log("layer yang sedang aktif : " + activeLayer);
//     };
//     fetchRasters();
//   }, [handleGetRaster, activeLayer]);

//   return (
//     <div style={container}>
//       {/* Sidebar */}
//       <motion.nav
//         initial={false}
//         animate={isSidebarOpen ? "open" : "closed"}
//         custom={height}
//         ref={containerRef}
//         style={nav}
//       >
//         <SidebarBackground />
//         <Navigation menuClicked={handleContentPanel} isOpen={isSidebarOpen} />
//         <MenuToggle
//           toggle={() => {
//             setSidebarOpen(!isSidebarOpen);
//             setShowPanel(false);
//             if (!isSidebarOpen) setShowPanel(true);
//           }}
//         />
//       </motion.nav>

//       {/* Map Section */}
//       <div style={mapContainer}>
//         <Map rasters={rasters} />
//       </div>

//       {/* Panel Upload */}
//       <AnimatePresence mode="wait">
//         {showPanel && activeContentPanel && (
//           <Panel activeContent={activeContentPanel} setRasters={setRasters} />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// const container: React.CSSProperties = {
//   display: "flex",
//   justifyContent: "flex-start",
//   alignItems: "stretch",
//   flex: 1,
//   height: "100dvh",
//   overflow: "hidden",
//   position: "relative",
// };

// const nav: React.CSSProperties = {
//   width: 300,
//   height: "100dvh",
//   position: "relative",
//   zIndex: 9999,
// };

// const mapContainer: React.CSSProperties = {
//   height: "100dvh",
//   width: "100%",
//   position: "absolute",
// };

// "use client";
// import { useRef, useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import Navigation from "../components/InteractiveMapComponent/SideBarMaps/NavigationMaps";
// import MenuToggle from "../components/InteractiveMapComponent/SideBarMaps/MenuToogle";
// import SidebarBackground from "../components/InteractiveMapComponent/SideBarMaps/SidebarBackground";
// import { useDimensions } from "../hooks/useDimension";
// import "../css/panelAnalysis.css";
// import { useUIStore, usePanelStore } from "../store/useUIStore";

// // OpenLayers
// import Map from "ol/Map";
// import View from "ol/View";
// import TileLayer from "ol/layer/Tile";
// import OSM from "ol/source/OSM";
// import DemoRasterLayer from "../components/InteractiveMapComponent/Map/DemoMaps";
// import { fromLonLat } from "ol/proj";
// import Panel from "../components/InteractiveMapComponent/Panel/Panel";

// export default function InteractiveMapPage() {
//   const { isSidebarOpen, setSidebarOpen, setShowPanel, showPanel } = useUIStore();
//   const { activeContentPanel, closePanel, openPanel } = usePanelStore();

//   const mapInstance = useRef<Map | null>(null);
//   const [isMapReady, setIsMapReady] = useState(false); // Flag map siap

//   const containerRef = useRef<HTMLDivElement>(null);
//   const { height } = useDimensions(containerRef);

//   const handleContentPanel = (menuKey: string) => {
//     if (activeContentPanel === menuKey) {
//       setShowPanel(false);
//       closePanel();
//     } else {
//       openPanel(menuKey);
//       setShowPanel(true);
//     }
//   };

//   // Inisialisasi map
//   useEffect(() => {
//     if (!mapInstance.current) {
//       console.log("🗺️ Membuat instance map...");
//       const map = new Map({
//         target: "map",
//         layers: [new TileLayer({ source: new OSM() })],
//         view: new View({
//           center: fromLonLat([106.8, -6.2]),
//           zoom: 7,
//         }),
//       });
//       mapInstance.current = map;
//       setIsMapReady(true); // ✅ peta siap
//     }

//     return () => {
//       console.log("🗑️ Membersihkan map...");
//       mapInstance.current?.setTarget(undefined);
//       mapInstance.current = null;
//       setIsMapReady(false);
//     };
//   }, []);

//   return (
//     <div style={container}>
//       {/* Sidebar */}
//       <motion.nav
//         initial={false}
//         animate={isSidebarOpen ? "open" : "closed"}
//         custom={height}
//         ref={containerRef}
//         style={nav}
//       >
//         <SidebarBackground />
//         <Navigation menuClicked={handleContentPanel} isOpen={isSidebarOpen} />
//         <MenuToggle
//           toggle={() => {
//             setSidebarOpen(!isSidebarOpen);
//             setShowPanel(false);

//             if (!isSidebarOpen) setShowPanel(true);
//           }}
//         />
//       </motion.nav>

//       {/* Map */}
//       <div style={mapContainer} id="map">
//         {isMapReady && <DemoRasterLayer map={mapInstance.current} />}
//       </div>

//       {/* Panel Upload */}
//       <AnimatePresence mode="wait">
//         {showPanel && activeContentPanel && (
//           <Panel activeContent={activeContentPanel} setRasters={''} />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// const container: React.CSSProperties = {
//   display: "flex",
//   justifyContent: "flex-start",
//   alignItems: "stretch",
//   flex: 1,
//   height: "100dvh",
//   overflow: "hidden",
//   position: "relative",
// };

// const nav: React.CSSProperties = {
//   width: 300,
//   height: "100dvh",
//   position: "relative",
//   zIndex: 9999,
// };

// const mapContainer: React.CSSProperties = {
//   height: "100dvh",
//   width: "100%",
//   position: "absolute",
// };
