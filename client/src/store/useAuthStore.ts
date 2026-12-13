import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthState } from "../types/auth";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      id: null,
      username: null,
      email: null,
      role: null,
      token: null,
      setAuth: (user) =>
        set({
          id: user.id,
          username: user.username,
          email: user.email,
          token: user.token,
          role: user.role,
        }),
      setLastPath: (path) => {
        localStorage.setItem("lastPath", path);
      },
      clearAuth: () =>
        set({
          id: null,
          username: null,
          email: null,
          role: null,
          token: null,
        }),
    }),
    {
      name: "kodehug-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        id: state.id,
        username: state.username,
        email: state.email,
        role: state.role,
        token: state.token,
      }),
    },
  ),
);
