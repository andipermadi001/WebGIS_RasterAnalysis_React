"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLayerToggleStore } from "../../../store/useLayerToggleStore";

interface LayerInfo {
  id: "ndvi" | "ndbi" | "nddi";
  label: string;
  color: string; // warna identifikasi layer
}

const layers: LayerInfo[] = [
  { id: "ndvi", label: "NDVI", color: "#4caf50" },
  { id: "ndbi", label: "NDBI", color: "#ff9800" },
  { id: "nddi", label: "NDDI", color: "#2196f3" },
];

function ToggleSwitch({
  isOn,
  onToggle,
  color,
}: {
  isOn: boolean;
  onToggle: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onToggle}
      style={{
        ...toggleContainer,
        justifyContent: isOn ? "flex-end" : "flex-start",
        backgroundColor: isOn ? color : "#ccc",
      }}
      title={isOn ? "Layer aktif" : "Layer nonaktif"}
    >
      <motion.div
        style={toggleHandle}
        layout
        transition={{ type: "spring", duration: 0.3, bounce: 0.25 }}
        animate={{ scale: isOn ? 1.3 : 1 }}
      />
    </button>
  );
}

export default function ProAnalysisPanel() {
  const { showNDVI, showNDBI, showNDDI, toggleLayer } = useLayerToggleStore();
  const [isOpen, setIsOpen] = useState(true);

  const stateMap: Record<string, boolean> = {
    ndvi: showNDVI,
    ndbi: showNDBI,
    nddi: showNDDI,
  };

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 1000, top: 0, bottom: 1000 }}
      style={panelStyle}
    >
      <div style={headerStyle}>
        <h4 style={{ margin: 0 }}>Layer Analysis</h4>
        <button onClick={() => setIsOpen(!isOpen)} style={collapseBtnStyle}>
          {isOpen ? "−" : "+"}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            style={{ overflow: "hidden", marginTop: "8px" }}
          >
            {layers.map((layer) => (
              <div
                key={layer.id}
                style={{
                  ...rowStyle,
                  backgroundColor: stateMap[layer.id]
                    ? `${layer.color}20`
                    : "#fff",
                }}
                title={layer.label}
              >
                <span
                  style={{ color: stateMap[layer.id] ? layer.color : "#555" }}
                >
                  {layer.label}
                </span>
                <ToggleSwitch
                  isOn={stateMap[layer.id]}
                  onToggle={() => toggleLayer(layer.id)}
                  color={layer.color}
                />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/** ===== Styles ===== */
const panelStyle: React.CSSProperties = {
  position: "absolute",
  top: 10,
  right: 10,
  zIndex: 2000,
  padding: "12px 16px",
  backgroundColor: "white",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  minWidth: "180px",
  cursor: "grab",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const collapseBtnStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  fontSize: "1.2rem",
  padding: 0,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "6px",
  padding: "4px 6px",
  borderRadius: "6px",
};

const toggleContainer: React.CSSProperties = {
  width: "40px",
  height: "20px",
  borderRadius: "12px",
  display: "flex",
  padding: "2px",
  cursor: "pointer",
};

const toggleHandle: React.CSSProperties = {
  width: "16px",
  height: "16px",
  borderRadius: "50%",
  backgroundColor: "white",
  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
};
