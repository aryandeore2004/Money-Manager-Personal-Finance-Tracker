import axios from "axios";
import { BASE_URL } from "./apiEndpoints.js";
import { clearSession, getToken, isTokenValid } from "./auth.js";

const axiosConfig = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Endpoints that do not require authentication
const excludeEndpoints = [
  "/login",
  "/register",
  "/status",
  "/activate",
  "/health",
];

const redirectToLogin = () => {
  clearSession(true);
  if (window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
};

// Request interceptor
axiosConfig.interceptors.request.use(
  (config) => {
    const shouldSkipToken = excludeEndpoints.some((endpoint) => {
      return config.url?.includes(endpoint);
    });

    if (!shouldSkipToken) {
      const accessToken = getToken();

      if (accessToken) {
        // Token already expired: log out now instead of sending a doomed request
        if (!isTokenValid()) {
          redirectToLogin();
          return Promise.reject(new Error("Session expired"));
        }
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor
axiosConfig.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const isAuthCall = excludeEndpoints.some((endpoint) =>
        error.config?.url?.includes(endpoint),
      );
      if (error.response.status === 401 && !isAuthCall) {
        redirectToLogin();
      } else if (error.response.status === 500) {
        console.error("Server error. Please try again later");
      }
    } else if (error.code === "ECONNABORTED") {
      console.error("Request timeout. Please try again.");
    }

    return Promise.reject(error);
  },
);

export default axiosConfig;
