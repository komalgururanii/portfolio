import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - simplified for portfolio
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

// Removed auth API - no longer needed for portfolio

// Projects API
export const projectsAPI = {
  getAll: (params = {}) => api.get("/projects", { params }),
  getById: (id) => api.get(`/projects/${id}`),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: (params = {}) => api.get("/testimonials", { params }),
  create: (data) => api.post("/testimonials", data),
};

// Contact API
export const contactAPI = {
  send: (data) => api.post("/contact", data),
};

// Skills API
export const skillsAPI = {
  getAll: (params = {}) => api.get("/skills", { params }),
};

// Health check
export const healthCheck = () => api.get("/health");

export default api;
