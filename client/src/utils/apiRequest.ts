import axios, { type InternalAxiosRequestConfig } from "axios";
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
    const refreshToken = useAuthStore.getState().refreshToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (
      refreshToken &&
      (config.url?.endsWith("/auth/refresh") ||
        config.url?.endsWith("/auth/logout"))
    ) {
      config.headers["X-Refresh-Token"] = refreshToken;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

//  Add interceptor for responses
let refreshPromise: Promise<string> | null = null;

apiRequest.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isAxiosError<{ message?: unknown; error?: unknown }>(error)) {
      if (error.response) {
        const { status, data } = error.response;

        const request = error.config as
          | (InternalAxiosRequestConfig & { _retry?: boolean })
          | undefined;
        if (
          status === 401 &&
          data?.message === "Token expired" &&
          request &&
          !request._retry &&
          !request.url?.endsWith("/auth/refresh")
        ) {
          request._retry = true;
          try {
            if (!refreshPromise) {
              refreshPromise = apiRequest
                .post<{
                  token: string;
                  user: {
                    id: string;
                    username: string;
                    email: string;
                    role: "student" | "admin";
                    isApproved: boolean;
                  };
                  refreshToken: string;
                }>("/auth/refresh")
                .then(({ data: refreshed }) => {
                  useAuthStore.getState().setAuth({
                    ...refreshed.user,
                    token: refreshed.token,
                    refreshToken: refreshed.refreshToken,
                  });
                  return refreshed.token;
                })
                .finally(() => {
                  refreshPromise = null;
                });
            }
            const token = await refreshPromise;
            request.headers.Authorization = `Bearer ${token}`;
            return apiRequest(request);
          } catch (refreshError) {
            useAuthStore.getState().clearAuth();
            return Promise.reject(refreshError);
          }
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
