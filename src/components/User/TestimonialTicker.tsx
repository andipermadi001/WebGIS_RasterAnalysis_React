import { motion } from "framer-motion";

export default function TestimonialTicker() {
  const testimonials = [
    {
      name: "Rani",
      role: "Mahasiswa",
      comment:
        "Web ini keren banget! Analisis rasternya bikin skripsi aku jauh lebih mudah 🎓✨",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Dimas",
      role: "Peneliti",
      comment:
        "Sangat membantu untuk riset saya, tampilannya simple tapi powerful 🔍🌍",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Siti",
      role: "Pecinta Lingkungan",
      comment:
        "Bisa pantau kondisi hutan dan lingkungan dengan cara yang seru 🌱💚",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "Budi",
      role: "Dosen",
      comment:
        "Sangat membantu menjelaskan materi SIG ke mahasiswa. Praktis banget 👨‍🏫",
      img: "https://randomuser.me/api/portraits/men/12.jpg",
    },
  ];

  return (
    <section
      className="py-5"
      style={{ background: "#fdfdfd", overflow: "hidden" }}
    >
      <div className="container">
        <h2 className="text-center fw-bold mb-4">💬 Apa Kata Pengunjung?</h2>

        {/* Wrapper untuk ticker */}
        <motion.div
          className="d-flex"
          animate={{ x: ["0%", "-100%"] }}
          transition={{ duration: 25, ease: "linear", repeat: Infinity }}
          style={{ gap: "1.5rem" }}
        >
          {/* Gandakan isi biar loop mulus */}
          {[...testimonials, ...testimonials].map((visitor, i) => (
            <div
              key={i}
              className="card shadow-sm border-0 p-3 rounded-4 text-center"
              style={{
                minWidth: "280px",
                maxWidth: "280px",
                background: "white",
              }}
            >
              <img
                src={visitor.img}
                alt={visitor.name}
                className="rounded-circle mb-3"
                style={{ width: "70px", height: "70px", objectFit: "cover" }}
              />
              <h6 className="fw-bold mb-1">{visitor.name}</h6>
              <p className="text-muted small mb-2">{visitor.role}</p>
              <p
                className="small"
                style={{ fontStyle: "italic", lineHeight: "1.4" }}
              >
                "{visitor.comment}"
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
