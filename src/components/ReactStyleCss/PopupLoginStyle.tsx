export const overlay: React.CSSProperties = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 99999999999999,
};

export const popupBox: React.CSSProperties = {
  position: "relative",
  background: "#fff",
  borderRadius: "12px",
  padding: "30px 20px",
  width: "340px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export const closeButton: React.CSSProperties = {
  position: "absolute",
  top: "10px",
  right: "10px",
  background: "transparent",
  border: "none",
  fontSize: "18px",
  cursor: "pointer",
};

export const tabs: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  gap: "40px",
  marginBottom: "20px",
};

export const tabButton: React.CSSProperties = {
  background: "transparent",
  border: "none",
  fontSize: "16px",
  fontWeight: 600,
  cursor: "pointer",
  padding: "5px 10px",
};

export const formStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "100%",
  height: "max-content",
};

export const submitButton: React.CSSProperties = {
  marginTop: "12px",
  backgroundColor: "dodgerblue",
  border: "none",
  borderRadius: "6px",
  padding: "12px",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
  width: "100%", // biar full lebar kayak input
  display: "block", // pastikan gak keinline
};
