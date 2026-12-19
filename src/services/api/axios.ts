import axios from "axios";

import { getApiError } from "./api-error";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    return Promise.reject(getApiError(error))
  },
);