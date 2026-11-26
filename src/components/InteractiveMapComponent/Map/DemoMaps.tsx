import { useEffect, useRef, useState } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import XYZ from "ol/source/XYZ";
import { fromLonLat } from "ol/proj";
import "ol/ol.css";
import { defaults as defaultControls } from "ol/control";
import { useLayerToggleStore } from "../../../store/useLayerToggleStore";
import { useLoadingStorePasir } from "../../../store/useLoadingStorePasir";
import { usePanelStore, useUIStore } from "../../../store/useUIStore";
import { LoadedRaster, RasterItem, Props } from "../../../types/rasterTypes";
import { rasterUrlsDemo } from "./DemoComponent/AllRasterUrl";
import { basemapSources } from "./DemoComponent/AllRasterUrl";
import { loadRasterLayer } from "../../../hooks/useLoadRaster";
import Legend from "./DemoComponent/LegendComponent";
import BasemapSelector from "./DemoComponent/BasemapSelector";

export default function InteractiveMapPageWithStore({
  isDemo,
  ndbiUrl,
  nddiUrl,
  ndviUrl,
}: Props) {
  const mapRef = useRef<Map | null>(null);
  const baseLayerRef = useRef<TileLayer<XYZ> | null>(null);
  const layersRef = useRef<LoadedRaster[]>([]);
  const [loadedRasters, setLoadedRasters] = useState<LoadedRaster[]>([]);
  const { setLoading } = useLoadingStorePasir();
  const { setSidebarOpen, setShowPanel } = useUIStore();
  const { openPanel } = usePanelStore();

  const { showNDBI, showNDDI, showNDVI } = useLayerToggleStore();

  const [currentBasemap, setCurrentBasemap] = useState<
    "osm" | "esriImagery" | "esriStreet"
  >("osm");

  console.log(isDemo);

  const rasterUrlsUser: RasterItem[] = [
    {
      url: ndbiUrl,
      name: "NDBI",
      color: "ndbi",
    },
    {
      url: nddiUrl,
      name: "NDDI",
      color: "nddi",
    },
    {
      url: ndviUrl,
      name: "NDVI",
      color: "default",
    },
  ];

  // === PILIH RASTER BERDASARKAN KONDISI ===
  const rasterUrls: RasterItem[] = isDemo ? rasterUrlsDemo : rasterUrlsUser;

  // === INIT MAP + LOAD RASTERS ===
  useEffect(() => {
    if (mapRef.current) return;

    const baseLayer = new TileLayer({
      source: basemapSources.osm,
    });
    baseLayerRef.current = baseLayer;

    const map = new Map({
      target: "map",
      layers: [baseLayer],
      view: new View({
        center: fromLonLat([106.8, -6.2]),
        zoom: 7,
        maxZoom: 19,
      }),
      controls: defaultControls({ attribution: true, zoom: false }),
    });

    mapRef.current = map;

    const loadAll = async () => {
      const loaded: LoadedRaster[] = [];
      for (const item of rasterUrls) {
        try {
          setShowPanel(false);
          setSidebarOpen(false);
          openPanel("");
          setLoading(true);
          const raster = await loadRasterLayer(item);
          loaded.push(raster);
          map.addLayer(raster.layer);
          setLoading(false);

          setTimeout(() => setSidebarOpen(true), 2000);
          setTimeout(() => setShowPanel(true), 2500);
          setTimeout(() => openPanel("UploadRaster"), 3000);
        } catch (err) {
          console.error("Failed to load raster:", item.url, err);
        }
      }
      layersRef.current = loaded;
      setLoadedRasters(loaded); // ← ini yang penting buat trigger render legend
      if (loaded.length > 0)
        map.getView().fit(loaded[0].extent, { duration: 1000, maxZoom: 14 });

      // Sync visibility
      loaded.forEach((l) => {
        if (l.name === "NDBI") l.layer.setVisible(showNDBI);
        if (l.name === "NDDI") l.layer.setVisible(showNDDI);
        if (l.name === "NDVI") l.layer.setVisible(showNDVI);
      });
    };

    loadAll();
  });

  // === SYNC STORE VISIBILITY KE LAYER ===
  useEffect(() => {
    layersRef.current.forEach((layer) => {
      switch (layer.name) {
        case "NDVI":
          layer.layer.setVisible(showNDVI);
          break;
        case "NDBI":
          layer.layer.setVisible(showNDBI);
          break;
        case "NDDI":
          layer.layer.setVisible(showNDDI);
          break;
      }
    });
  }, [showNDVI, showNDBI, showNDDI]);

  // === SWITCH BASEMAP (ganti source, bukan layer) ===
  const switchBasemap = (key: "osm" | "esriImagery" | "esriStreet") => {
    setCurrentBasemap(key);
    if (baseLayerRef.current) {
      baseLayerRef.current.setSource(basemapSources[key]);
    }
  };

  return (
    <div style={{ position: "relative", height: "100dvh" }}>
      {/* LEGEND */}
      <Legend
        loadedRasters={loadedRasters}
        showLayers={{
          ndvi: showNDVI,
          ndbi: showNDBI,
          nddi: showNDDI,
        }}
      />
      {/* BASEMAP SELECTOR */}
      <BasemapSelector current={currentBasemap} onChange={switchBasemap} />

      {/* === MAP === */}
      <div id="map" style={{ height: "100%", width: "100%" }} />
    </div>
  );
}
