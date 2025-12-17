import axios from "axios";

// Chỉ định nghĩa host, không include endpoint
const API_BASE = "http://192.168.1.3:5000"; // dùng cho Android Emulator

const apiService = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiService;
