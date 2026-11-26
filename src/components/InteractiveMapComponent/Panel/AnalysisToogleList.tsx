"use client";

import { motion } from "framer-motion";
import { CSSProperties, useEffect } from "react";
import { useLayerToggleStore } from "../../../store/useLayerToggleStore";
// import { useCacheStore } from "../../../store/useCacheStore";

// ToggleSwitch component
interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}

function ToggleSwitch({ isOn, onToggle }: ToggleSwitchProps) {
  return (
    <button
      className="toggle-container"
      style={{
        ...container,
        justifyContent: isOn ? "flex-end" : "flex-start",
        backgroundColor: isOn ? "#b087e5ff" : "#e0e0e0",
      }}
      onClick={onToggle}
      aria-checked={isOn}
      role="switch"
    >
      <motion.div
        className="toggle-handle"
        style={handle}
        layout
        transition={{ type: "spring", duration: 0.3, bounce: 0.25 }}
        animate={{ scale: isOn ? 1.3 : 1 }}
      />
    </button>
  );
}

// AnalysisToggleList component
export default function AnalysisToggleList() {
  const { showNDVI, showNDBI, showNDDI, setLayerVisibility } =
    useLayerToggleStore();

  // tangkap apakah sudah ada hasil analisis
  // const analysisPython = useCacheStore().analysisReady;

  // cek layer yang aktif
  useEffect(() => {
    console.log("NDVI:", showNDVI, "NDBI:", showNDBI, "NDDI:", showNDDI);
  }, [showNDVI, showNDBI, showNDDI]);

  const analyses: {
    id: "ndvi" | "ndbi" | "nddi";
    label: string;
    isOn: boolean;
  }[] = [
    {
      id: "ndvi",
      label: "NDVI (Normalized Difference Vegetation Index)",
      isOn: showNDVI,
    },
    {
      id: "ndbi",
      label: "NDBI (Normalized Difference Built-up Index)",
      isOn: showNDBI,
    },
    {
      id: "nddi",
      label: "NDDI (Normalized Difference Drought Index)",
      isOn: showNDDI,
    },
  ];
  return (
    <>
      <div className="analysis-container" style={analysisContainer}>
        <h2 style={titleStyle}>Opsi Analisis</h2>

        <ul style={listStyle}>
          {analyses.map(({ id, label, isOn }) => (
            <li key={id} style={listItemStyle}>
              <span style={labelStyle}>{label}</span>
              <ToggleSwitch
                isOn={isOn}
                onToggle={() =>
                  setLayerVisibility(id as "ndvi" | "ndbi" | "nddi")
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/**
 * ============== Styles ================
 */

const analysisContainer: CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  padding: "20px",
  backgroundColor: "#f9f9f9",
  borderRadius: "10px",
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
};

const titleStyle: CSSProperties = {
  textAlign: "center",
  color: "#333",
  marginBottom: "20px",
  fontSize: "1.5rem",
};

const listStyle: CSSProperties = {
  listStyleType: "none",
  padding: 0,
  margin: 0,
};

const listItemStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
  marginBottom: "10px",
  backgroundColor: "#fff",
  borderRadius: "8px",
  border: "1px solid #ddd",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
};

const labelStyle: CSSProperties = {
  fontSize: "1.1rem",
  color: "#555",
  fontWeight: 500,
};

const container: CSSProperties = {
  width: "78px",
  height: "30px",
  borderRadius: "20px",
  cursor: "pointer",
  display: "flex",
  padding: "4px",
  transition: "background-color 0.3s ease, box-shadow 0.3s ease",
  border: "1px solid #ccc",
  boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.1)",
};

const handle: CSSProperties = {
  width: "20px",
  height: "20px",
  backgroundColor: "#fff",
  borderRadius: "50%",
  boxShadow: "0 3px 6px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.1)",
  border: "1px solid #ddd",
};
