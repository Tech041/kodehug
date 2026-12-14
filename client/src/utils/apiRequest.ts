import axios from "axios";
import { toast } from "sonner";
import { useAuthStore } from "../store/useAuthStore";

const apiRequest = axios.create({
  baseURL:
    import.meta.env.VITE_BACKEND_URL,
});

// Add interceptor for requests
apiRequest.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

//  Add interceptor for responses
apiRequest.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError<{ message?: unknown; error?: unknown }>(error)) {
      if (error.response) {
        const { status, data } = error.response;

        if (status === 401 && data?.message === "Token expired") {
          useAuthStore.getState().clearAuth();
        }

        const apiMessage = [data?.message, data?.error].find(
          (message): message is string =>
            typeof message === "string" && message.trim().length > 0,
        );
        toast.error(
          apiMessage ??
            (status === 429
              ? "Too many attempts. Retry later."
              : "An unexpected error occurred."),
        );
      } else {
        toast.error(error.message || "Unable to connect to the server.");
      }
    } else {
      toast.error(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.",
      );
    }

    return Promise.reject(error);
  },
);

export default apiRequest;
