import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.DJANGO_API_URL,
  withCredentials: true,
});

export default axiosInstance;
