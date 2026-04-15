import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:3002/api"
});

API.interceptors.request.use((req) => {
  const isAdminRoute = window.location.pathname.startsWith("/admin");
  const token = isAdminRoute ? localStorage.getItem("adminToken") : localStorage.getItem("userToken");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const isAdminRoute = window.location.pathname.startsWith("/admin");
      if (isAdminRoute) {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin-login";
      } else {
        localStorage.removeItem("userToken");
        localStorage.removeItem("user");
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export default API;