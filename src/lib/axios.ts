import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_AUX_API_URL || "http://localhost:2000",
});
