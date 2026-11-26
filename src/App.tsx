import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Routes, Route, useLocation } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import InteractiveMapPage from "./pages/InteractiveMapPage";
import Navbar from "./components/Navbar";

import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./components/User/ProtectedRoute";
import DashboardPage from "./pages/UserDasboardPage";
import LoginPopup from "./components/User/RegisterLoginForm";
import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import { useAuthStore } from "./store/useAuthStore";
import { clearAllRasterCache } from "./lib/rasterCache";
import TestMapPage from "./pages/TestMapPage";
import PasirLoader from "./components/loaderComponent/PasirLoader";
import { useLoadingStorePasir } from "./store/useLoadingStorePasir";
// import { GlobalToast } from "./lib/toastFixBug";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const location = useLocation();
  const { isLoading } = useLoadingStorePasir();

  // 🔁 Bersihkan localStorage saat awal masuk dan belum login
  useEffect(() => {
    console.log("useEffect jalan");

    const token = localStorage.getItem("token");
    console.log("Token di localStorage:", token);

    if (!token) {
      useAuthStore.persist.clearStorage(); // ✅ hapus hanya key yang dipakai Zustand
      useAuthStore.getState().logout(); // ✅ reset state
      clearAllRasterCache();
    }
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ padding: 0 }}>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          style={{ zIndex: 999999999999999 }}
        />

        {isLoading && <PasirLoader />}

        {/* Popup login muncul di atas semua halaman */}
        {showLogin && <LoginPopup onClose={() => setShowLogin(false)} />}
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <HomePage />
                </PageWrapper>
              }
            />
            <Route path="/map" element={<InteractiveMapPage />} />
            <Route path="/testMap" element={<TestMapPage />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute onRequireLogin={() => setShowLogin(true)}>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />

            <Route path="about" element={<AboutPage />} />
          </Routes>
        </AnimatePresence>
      </main>
    </>
  );
}

/**
 * Wrapper dengan animasi
 */
function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      style={{ width: "100%", height: "100%" }}
    >
      {children}
    </motion.div>
  );
}

export default App;
