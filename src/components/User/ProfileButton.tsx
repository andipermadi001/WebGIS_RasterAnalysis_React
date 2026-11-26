import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";

export default function ProfileButton() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  return (
    <button
      onClick={() => navigate("/dashboard")}
      style={{
        position: "absolute",
        right: 0,
        marginRight: 20,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontSize: 16,
        color: "#333",
      }}
    >
      <i className="bi bi-person-circle" style={{ fontSize: 20 }}></i>
      <span>{user?.username || "gagal ambil username"}</span>
    </button>
  );
}
