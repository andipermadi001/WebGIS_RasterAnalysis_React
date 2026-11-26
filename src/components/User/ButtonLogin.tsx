// components/LoginButton.tsx
import { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore"; // sesuaikan path

type LoginButtonProps = {
  onClick: () => void; // callback buat buka popup
};

export default function LoginButton({ onClick }: LoginButtonProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    setAuthenticated(Boolean(token));
  }, [setAuthenticated]);

  return (
    <button
      onClick={onClick}
      style={{
        position: "absolute",
        right: 0,
        marginRight: 20,
        border: "1px solid #ddd",
        borderRadius: 6,
        cursor: "pointer",
        backgroundColor: isAuthenticated ? "#eee" : "dodgerblue",
        color: isAuthenticated ? "#333" : "#fff",
        fontWeight: 500,
      }}
    >
      {isAuthenticated ? "Profile" : "Login"}
    </button>
  );
}
