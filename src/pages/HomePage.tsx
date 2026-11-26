import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router";
import "../css/homepage.css";

export default function HomePage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Parallax transform
  const earthY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const earthScale = useTransform(scrollYProgress, [0, 1], [1.2, 1.5]);
  const cloudLeftX = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const cloudRightX = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

  return (
    <div ref={ref} style={{ position: "relative", overflowX: "hidden" }}>
      {/* 🌍 Global Parallax Layer */}
      <motion.div
        style={{
          position: "fixed",
          top: "20%",
          left: "50%",
          fontSize: "20rem",
          opacity: 0.08,
          y: earthY,
          scale: earthScale,
          transform: "translateX(-50%)",
          pointerEvents: "none",
        }}
      >
        🌍
      </motion.div>

      <motion.div
        style={{
          position: "fixed",
          top: "10%",
          left: "5%",
          fontSize: "8rem",
          opacity: 0.15,
          x: cloudLeftX,
          pointerEvents: "none",
        }}
      >
        ☁️
      </motion.div>

      <motion.div
        style={{
          position: "fixed",
          top: "30%",
          right: "5%",
          fontSize: "8rem",
          opacity: 0.15,
          x: cloudRightX,
          pointerEvents: "none",
        }}
      >
        ☁️
      </motion.div>

      {/* Section 1: Hero */}
      <section className="hero-section vh-100 text-center d-flex flex-column justify-content-center align-items-center position-relative overflow-hidden bg-primary">
        {/* 🌍 Extra hero background (optional, bisa dihapus kalau double) */}
        <motion.div
          style={{
            fontSize: "20rem",
          }}
          className="position-absolute top-50 start-50 translate-middle text-white opacity-10"
        >
          🌍
        </motion.div>

        <motion.h1
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="fw-bold display-3 text-white position-relative"
        >
          🗺️ Raster Data Analysis
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="lead text-light mt-3 position-relative"
        >
          Analisis spasial modern dengan peta interaktif & visualisasi data
          raster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="d-flex gap-3 mt-4 position-relative"
        >
          <Link to="/map" className="btn btn-light btn-lg shadow">
            🚀 Mulai Analisis
          </Link>
          <Link to="/about" className="btn btn-outline-light btn-lg">
            ℹ️ Tentang Kami
          </Link>
        </motion.div>
      </section>

      {/* Section 2: Why Raster */}
      <section
        style={{
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          background: "#f9f9f9",
        }}
      >
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">
            🌟 Mengapa Analisis Raster?
          </h2>
          <div className="row g-4">
            <div className="col-md-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="card p-4 shadow-sm text-center bg-warning-subtle"
                style={{ borderRadius: "20px" }}
              >
                <h1>🌱</h1>
                <h4>Lingkungan</h4>
                <p>Pantau hutan & pertanian, biar bumi tetep ijo 🍀</p>
              </motion.div>
            </div>
            <div className="col-md-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="card p-4 shadow-sm text-center bg-info-subtle"
                style={{ borderRadius: "20px" }}
              >
                <h1>🏭</h1>
                <h4>Industri</h4>
                <p>Cek polusi & dampak pabrik. Jangan sampe udara jadi 😷</p>
              </motion.div>
            </div>
            <div className="col-md-4">
              <motion.div
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="card p-4 shadow-sm text-center bg-success-subtle"
                style={{ borderRadius: "20px" }}
              >
                <h1>🌊</h1>
                <h4>Iklim</h4>
                <p>Pantau suhu, hujan, & iklim biar ga kaget 🌦️</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-dark text-light text-center py-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          © {new Date().getFullYear()} Raster Analysis Web 🌍 — Dibuat dengan ❤️
          oleh Andi Permadi
        </motion.p>
      </footer>
    </div>
  );
}
