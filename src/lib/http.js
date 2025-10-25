import axios from "axios";

// const baseUrl = "http://localhost:8080";
const baseUrl =
  import.meta.env.VITE_API_URL ||
  "/";

const API = axios.create({
  baseURL: baseUrl,
});

const authInterceptor = (req) => {
  let token = null;
  const tokenData = localStorage.getItem("token") || null;

  if (tokenData != null) {
    token = tokenData;
  }

  if (token) req.headers.Authorization = `Bearer ${token}`;

  return req;
};

API.interceptors.request.use(authInterceptor);

export { API, baseUrl };
