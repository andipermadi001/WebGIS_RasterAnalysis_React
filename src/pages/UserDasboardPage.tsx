import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NODE_API_URL } from "../config/api";

interface User {
  id: number;
  username: string;
  email: string;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        window.location.href = "/";
        return;
      }

      try {
        const response = await fetch(`${NODE_API_URL}/api/users/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          localStorage.removeItem("token");

          return;
        }

        const result = await response.json();
        setUser(result.user);
      } catch (err) {
        console.error("Fetch user failed", err);
        localStorage.removeItem("token");
        window.location.href = "/login";
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  if (loading) {
    return (
      <div className="d-flex vh-100 justify-content-center align-items-center">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white shadow-sm p-4"
        style={{ width: 250 }}
      >
        <h4 className="fw-bold text-primary mb-4">✨ Dashboard</h4>
        <ul className="nav flex-column gap-3">
          <li className="nav-item">
            <a href="#" className="nav-link text-dark fw-medium">
              🏠 Home
            </a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link text-dark fw-medium">
              👤 Profile
            </a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link text-dark fw-medium">
              ⚙️ Settings
            </a>
          </li>
        </ul>
        <button className="btn btn-danger w-100 mt-5" onClick={handleLogout}>
          🚪 Logout
        </button>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex-grow-1 p-5"
      >
        {user ? (
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="card shadow-lg border-0"
          >
            <div className="card-body">
              <h2 className="card-title">
                Welcome, <span className="text-primary">{user.username}</span>{" "}
                🎉
              </h2>
              <p className="card-text mt-3">📧 Email: {user.email}</p>
              <p className="text-muted">🆔 User ID: {user.id}</p>
            </div>
          </motion.div>
        ) : (
          <div className="alert alert-warning">User not found</div>
        )}
      </motion.main>
    </div>
  );
}
