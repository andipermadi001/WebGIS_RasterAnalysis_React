import { LoadedRaster } from "../../../../types/rasterTypes";

interface LegendProps {
  loadedRasters: LoadedRaster[];
  showLayers: { ndvi: boolean; ndbi: boolean; nddi: boolean };
}

export default function Legend({ loadedRasters, showLayers }: LegendProps) {
  const activeLayers = loadedRasters.filter((l) => {
    const key = l.name.toLowerCase() as "ndvi" | "ndbi" | "nddi";
    return (
      (key === "ndvi" && showLayers.ndvi) ||
      (key === "ndbi" && showLayers.ndbi) ||
      (key === "nddi" && showLayers.nddi)
    );
  });

  return (
    <div style={legendContainer}>
      <h4 style={legendTitle}>Legenda Indeks</h4>

      {activeLayers.length === 0 && (
        <div style={noLayerText}>Tidak ada layer aktif</div>
      )}

      {activeLayers.map((l) => (
        <div key={l.name} style={legendItem}>
          <div style={legendLabel}>{l.name}</div>

          {/* COLOR SCALE BAR */}
          <canvas
            width={180}
            height={12}
            ref={(canvas) => {
              if (!canvas) return;
              const ctx = canvas.getContext("2d")!;
              const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);

              for (let i = 0; i <= 10; i++) {
                grad.addColorStop(i / 10, l.scale(i / 10).hex());
              }

              ctx.fillStyle = grad;
              ctx.fillRect(0, 0, canvas.width, canvas.height);

              ctx.strokeStyle = "#ccc";
              ctx.lineWidth = 1;
              ctx.strokeRect(0, 0, canvas.width, canvas.height);
            }}
            style={{ display: "block", marginBottom: 4, borderRadius: 4 }}
          />

          <div style={legendMinMax}>
            <span>{l.min.toFixed(3)}</span>
            <span>{l.max.toFixed(3)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ==== STYLE OBJECTS ====
const legendContainer = {
  position: "absolute" as const,
  top: 16,
  right: 16,
  zIndex: 999,
  background: "white",
  padding: "12px 16px",
  borderRadius: "12px",
  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.15)",
  maxWidth: 220,
  maxHeight: "70dvh",
  overflowY: "auto" as const,
  fontFamily: "system-ui, sans-serif",
};

const legendTitle = {
  margin: "0 0 12px 0",
  fontSize: 14,
  fontWeight: 600,
  color: "#333",
  borderBottom: "1px solid #eee",
  paddingBottom: 8,
};

const legendItem = {
  marginBottom: 14,
  paddingBottom: 10,
  borderBottom: "1px dashed #ddd",
};

const legendLabel = {
  fontSize: 13,
  fontWeight: "bold",
  color: "#222",
  marginBottom: 4,
};

const legendMinMax = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: 11,
  color: "#555",
};

const noLayerText = {
  fontSize: 12,
  color: "#999",
  fontStyle: "italic",
};
