import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import LoginPopup from "./User/RegisterLoginForm";
import { useState, useEffect } from "react";
import LoginButton from "./User/ButtonLogin";
import ProfileButton from "./User/ProfileButton"; // ✅ Tambahkan ini
import { useAuthStore } from "../../src/store/useAuthStore";

const navItems = [
  { label: "Home", icon: "🏠", path: "/" },
  { label: "Map", icon: "🗺️", path: "/map" },
  { label: "Dashboard", icon: "📊", path: "/Dashboard" },
  { label: "About", icon: "ℹ️", path: "/about" },
  { label: "TestMap", icon: "❌", path: "/testMap" },
];

export default function AnimatedNavbar() {
  const [showLogin, setShowLogin] = useState(false);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  // Cek token saat navbar pertama kali dimount
  useEffect(() => {
    const token = localStorage.getItem("token");
    setAuthenticated(Boolean(token));
  }, [setAuthenticated]);

  return (
    <nav style={nav}>
      <ul style={tabsContainer}>
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            style={({ isActive }) => ({
              ...tab,
              backgroundColor: isActive ? "#f9f9f9" : "transparent",
            })}
          >
            {({ isActive }) => (
              <>
                {item.icon} {item.label}
                {isActive ? (
                  <motion.div style={underline} layoutId="underline" />
                ) : null}
              </>
            )}
          </NavLink>
        ))}

        {/* ✅ Render login atau profile tergantung status */}
        {!isAuthenticated ? (
          <LoginButton onClick={() => setShowLogin(true)} />
        ) : (
          <ProfileButton />
        )}

        {/* ✅ Popup login */}
        {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
      </ul>
    </nav>
  );
}

/** Styles */
const nav: React.CSSProperties = {
  background: "#fff",
  padding: "10px 20px",
  borderBottom: "1px solid #ddd",
  height: 50,
};

const tabsContainer: React.CSSProperties = {
  listStyle: "none",
  display: "flex",
  gap: "20px",
  margin: 0,
  padding: 0,
};

const tab: React.CSSProperties = {
  position: "relative",
  padding: "0 10px",
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
  fontWeight: 500,
  color: "#333",
  textDecoration: "none",
};

const underline: React.CSSProperties = {
  position: "absolute",
  bottom: -5,
  left: 0,
  right: 0,
  height: 3,
  background: "dodgerblue",
  borderRadius: 2,
};
