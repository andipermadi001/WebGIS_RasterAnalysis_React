"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "../components/InteractiveMapComponent/SideBarMaps/NavigationMaps";
import MenuToggle from "../components/InteractiveMapComponent/SideBarMaps/MenuToogle";
import SidebarBackground from "../components/InteractiveMapComponent/SideBarMaps/SidebarBackground";
import Panel from "../components/InteractiveMapComponent/Panel/Panel";
import { useDimensions } from "../hooks/useDimension";
import "../css/panelAnalysis.css";
import { useUIStore, usePanelStore } from "../store/useUIStore";
import InteractiveMapPageDemo from "../components/InteractiveMapComponent/Map/DemoMaps";
import { useMapAnalysis } from "../api/useMapAnalysis";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { toast } from "react-toastify";
import PasirLoader from "../components/loaderComponent/PasirLoader";

// import { useAnalysisStore } from "../store/useAnalysisStore";

export default function InteractiveMapPage() {
  // store global
  const { isSidebarOpen, setSidebarOpen, showPanel, setShowPanel } =
    useUIStore();

  // loading
  const [isLoading, setIsLoading] = useState(false);

  const [isDemoLayers, setIsDemoLayers] = useState<boolean | null>(null);
  const { activeContentPanel, closePanel, openPanel } = usePanelStore();
  const { handleGetRaster } = useMapAnalysis();
  const containerRef = useRef<HTMLDivElement>(null);
  const { height } = useDimensions(containerRef);

  const { ndbiUrl, nddiUrl, ndviUrl } = useAnalysisStore();

  // Fungsi yang akan dipanggil saat menu diklik

  const handleContentPanel = (menuKey: string) => {
    if (activeContentPanel === menuKey) {
      setShowPanel(false);
      closePanel();
    } else {
      openPanel(menuKey);
      setShowPanel(true);
    }
  };

  useEffect(() => {
    console.log("Cek token & data raster...");
    const initializeMap = async () => {
      setIsLoading(true);

      const token = localStorage.getItem("token");

      // 1. Kalau TIDAK ada token → langsung demo mode
      if (!token) {
        console.log("Token tidak ada → pakai demo layers");
        setIsDemoLayers(true);
        setIsLoading(false);
        return; // STOP DI SINI → tidak lanjut ke bawah
      }

      try {
        // 2. Ada token → cek data raster

        const requestRaster = await handleGetRaster();
        console.log("Data dari py:", requestRaster.length);

        // jika user blom pernah upload file
        if (requestRaster.length == 0) {
          setIsDemoLayers(true);
          setIsLoading(false);
        }

        // Misal: jika ada data → set URL ke store (di tempat lain)
        // Di sini kita asumsikan ndbiUrl, nddiUrl, ndviUrl sudah di-set di store

        // Cek apakah URL dari store sudah terisi
        if (ndbiUrl && ndbiUrl !== "") {
          console.log("Udah dapet data dari py, sipp!");
          setIsDemoLayers(false);
        } else {
          console.log("Belum dapet data raster dari py → pakai demo");
          // setIsDemoLayers(true);
        }
      } catch (error) {
        console.error("Gagal fetch raster:", error);
        toast.error("gagal menampilkan peta coba refresh");
      } finally {
        setIsLoading(false);
      }
    };

    initializeMap();
  }, [handleGetRaster, ndbiUrl, nddiUrl, ndviUrl]); // dependensi lengkap

  return (
    <div style={container}>
      {/* Sidebar */}
      <motion.nav
        initial={false}
        animate={isSidebarOpen ? "open" : "closed"}
        custom={height}
        ref={containerRef}
        style={nav}
      >
        <SidebarBackground />
        <Navigation menuClicked={handleContentPanel} isOpen={isSidebarOpen} />
        <MenuToggle
          toggle={() => {
            setSidebarOpen(!isSidebarOpen);
            setShowPanel(false);
            if (!isSidebarOpen) setShowPanel(true);
          }}
        />
      </motion.nav>

      {/* Map Section */}
      <div style={mapContainer}>
        {/* Saat masih loading atau belum tahu mode (null) */}
        {(isLoading || isDemoLayers === null) && <PasirLoader />}

        {/* Render peta hanya kalau loading selesai & mode sudah ditentukan */}
        {!isLoading && isDemoLayers !== null && (
          <InteractiveMapPageDemo
            isDemo={isDemoLayers}
            ndbiUrl={ndbiUrl}
            nddiUrl={nddiUrl}
            ndviUrl={ndviUrl}
          />
        )}
      </div>

      {/* Panel Upload */}
      <AnimatePresence mode="wait">
        {showPanel && activeContentPanel && (
          <Panel activeContent={activeContentPanel} setRasters={() => []} />
        )}
      </AnimatePresence>
    </div>
  );
}

const mapContainer: React.CSSProperties = {
  height: "100dvh",
  width: "100%",
  position: "absolute",
};

const container: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1,
  height: "100dvh",
  overflow: "hidden",
  position: "relative",
};

const nav: React.CSSProperties = {
  width: 300,
  height: "100dvh",
  position: "relative",
  zIndex: 9999,
};
