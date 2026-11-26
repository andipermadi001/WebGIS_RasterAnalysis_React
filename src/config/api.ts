// API URLs are configured in Vercel Project Settings > Environment Variables.
// Local defaults keep the existing development setup working.
export const NODE_API_URL =
  import.meta.env.VITE_NODE_API_URL || "http://localhost:8080";

export const PYTHON_API_URL =
  import.meta.env.VITE_PYTHON_API_URL || "http://localhost:8000";
