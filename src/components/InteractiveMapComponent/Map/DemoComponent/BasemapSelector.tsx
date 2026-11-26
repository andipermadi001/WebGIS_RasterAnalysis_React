interface Props {
  current: string;
  onChange: (val: "osm" | "esriImagery" | "esriStreet") => void;
}

export default function BasemapSelector({ current, onChange }: Props) {
  return (
    <div style={container}>
      <select
        value={current}
        onChange={(e) =>
          onChange(e.target.value as "osm" | "esriImagery" | "esriStreet")
        }
        style={selectStyle}
      >
        <option value="osm">🗺️ OpenStreetMap</option>
        <option value="esriImagery">🌏 Esri Satellite</option>
        <option value="esriStreet">🛣️ Esri Street</option>
      </select>
    </div>
  );
}

const container = {
  position: "absolute" as const,
  bottom: 60,
  right: 16,
  zIndex: 1000,
  width: 200,
};

const selectStyle = {
  fontSize: 13,
  padding: "8px 12px",
  borderRadius: 10,
  backgroundColor: "white",
};
