type Props = {
  progress: number; // nilai 0–100
  message?: string;
};

export default function ProgressLoader({ progress, message }: Props) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.box}>
        <div style={styles.text}>{message || "Loading..."}</div>
        <div style={styles.barContainer}>
          <div style={{ ...styles.barFill, width: `${progress}%` }} />
        </div>
        <div style={styles.percent}>{progress}%</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1000,
    backgroundColor: "rgba(255,255,255,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    minWidth: "300px",
    textAlign: "center" as const,
  },
  text: {
    marginBottom: "10px",
    fontSize: "16px",
    fontWeight: "bold",
  },
  barContainer: {
    width: "100%",
    height: "10px",
    backgroundColor: "#eee",
    borderRadius: "5px",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    backgroundColor: "#007bff",
    transition: "width 0.3s ease",
  },
  percent: {
    marginTop: "8px",
    fontSize: "14px",
    color: "#555",
  },
};
