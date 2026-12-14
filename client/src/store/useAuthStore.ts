import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AuthState } from "../types/auth";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      id: null,
      username: null,
      email: null,
      token: null,
      refreshToken: null,
      role: null,
      isApproved: false,
      setAuth: (user) =>
        set({
          id: user.id,
          username: user.username,
          email: user.email,
          token: user.token,
          refreshToken: user.refreshToken,
          role: user.role,
          isApproved: user.isApproved,
        }),
      setProfile: (user) =>
        set({
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          isApproved: user.isApproved,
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
          refreshToken: null,
          isApproved: false,
        }),
    }),
    {
      name: "kodehug-auth",
      storage: createJSONStorage(() => sessionStorage),
      partialize: (state) => ({
        id: state.id,
        username: state.username,
        email: state.email,
        token: state.token,
        refreshToken: state.refreshToken,
        role: state.role,
        isApproved: state.isApproved,
      }),
    },
  ),
);
