import axios from "axios";

// Creating an instance of axios with some default configurations
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api/v1`,
  withCredentials: true,
});

export default api;
