import { motion } from "framer-motion";
import TestimonialTicker from "../components/User/TestimonialTicker";

export default function AboutPage() {
  return (
    <div className="about-wrapper">
      {/* Hero Section */}
      <section
        className="vh-100 d-flex flex-column justify-content-center align-items-center text-center text-white"
        style={{
          background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
          padding: "2rem",
        }}
      >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="fw-bold display-3 mb-4"
        >
          ℹ️ Tentang Kami
        </motion.h1>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="lead w-75 mx-auto"
        >
          Kami percaya bahwa analisis peta itu tidak harus membosankan. 🎉
          Dengan teknologi modern, kita bisa membuat data raster jadi seru,
          interaktif, dan bermanfaat untuk semua orang 🌍✨.
        </motion.p>
      </section>

      {/* Founder Section */}
      <section
        className="d-flex flex-column justify-content-center align-items-center text-center py-5"
        style={{
          minHeight: "100dvh",
          background: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
        }}
      >
        <motion.h2
          className="fw-bold mb-5 text-dark"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          👨‍💻 Siapa di Balik Layar?
        </motion.h2>

        <motion.div
          className="card shadow-lg border-0 text-center p-5 rounded-4"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 200 }}
          style={{
            maxWidth: "500px",
            background: "white",
            color: "#333",
          }}
        >
          <div className="display-1 mb-3">🧑‍💻</div>
          <h3 className="fw-bold">Andi Permadi</h3>
          <p className="text-muted">Founder & Developer</p>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
            Andi adalah seorang pengembang web & analis geospasial yang percaya
            bahwa data peta bisa lebih dari sekadar koordinat — tapi juga bisa
            jadi pengalaman visual yang seru.
          </p>
        </motion.div>
      </section>

      {/* Testimoni / Komentar Section */}
      <section
        className="py-5"
        style={{ background: "#fdfdfd", minHeight: "100dvh" }}
      >
        <div className="container">
          <TestimonialTicker />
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
