import axios from "axios";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: true,
});

http.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("token");

    // Ensure headers object exists
    if (!config.headers) {
      return config;
    }

    // Attach token
    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
      config.headers.set("x-auth-token", token);
    }

    // Handle FormData vs JSON
    if (config.data instanceof FormData) {
      // Let browser set multipart boundary
      config.headers.delete("Content-Type");
    } else {
      config.headers.set("Content-Type", "application/json");
    }

  } catch {
    // ignore
  }

  return config;
});

export default http;
