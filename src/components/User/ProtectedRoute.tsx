import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({
  children,
  onRequireLogin,
}: {
  children: React.ReactElement;
  onRequireLogin: () => void;
}) => {
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      onRequireLogin(); // baru dipanggil setelah render
    }
  }, [token, onRequireLogin]);

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
