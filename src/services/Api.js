import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api"; // sesuaikan dengan backend kamu

// Buat instance axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ===================================
// INTERCEPTOR: tambahin token otomatis
// ===================================
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ===================================
// AUTH SERVICE
// ===================================
export const login = async (email, password) => {
  try {
    const response = await api.post("/login", { email, password });
    return response.data; // { token, user }
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};

export const logout = async () => {
  try {
    return await api.post("/logout");
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};

// ===================================
// Contoh ambil data user ter-auth
// ===================================
export const getProfile = async () => {
  try {
    const response = await api.get("/user");
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};

export default api;
