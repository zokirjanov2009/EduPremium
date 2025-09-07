// src/api.js
import axios from "axios";

const API_URL = "http://localhost:5000/api"; // backend manzili

// Axios instance
const api = axios.create({
  baseURL: API_URL,
});

// Agar token bo'lsa, har bir so'rovga qo'shib yuboriladi
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
