import axios from "axios";
import type { ApiErrorResponse } from "./api.types";

export function getApiError(error: unknown): ApiErrorResponse {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (error.response?.data) {
      return error.response.data;
    }

    if (error.code === "ECONNABORTED") {
      return {
        message: "Request timed out",
        statusCode: 408,
      };
    }

    if (!error.response) {
      return {
        message: "Unable to connect to the server",
      };
    }
  }

  return {
    message: "An unexpected error occurred",
  };
};