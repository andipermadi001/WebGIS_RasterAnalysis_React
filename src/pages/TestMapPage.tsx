import MapComponent from "./test";
// import { useAuthStore } from "../store/useAuthStore";

export default function TestMapPage() {
  return (
    <div style={container}>
      {/* Map Section */}
      <div style={mapContainer}>
        <MapComponent />
      </div>

      {/* Panel Upload */}
    </div>
  );
}

const container: React.CSSProperties = {
  display: "flex",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1,
  margin: "20px 0px",
  height: "100dvh",
  overflow: "hidden",
  position: "relative",
};

const mapContainer: React.CSSProperties = {
  height: "100dvh",
  width: "100%",
  position: "absolute",
};
