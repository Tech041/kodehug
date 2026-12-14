export interface AuthState {
  id: string | null;
  username: string | null;
  email: string | null;
  token: string | null;
  refreshToken: string | null;
  role: "student" | "admin" | null;
  isApproved: boolean;
  setAuth: (user: {
    id: string;
    username: string;
    email: string;
    token: string;
    refreshToken: string;
    role: "student" | "admin";
    isApproved: boolean;
  }) => void;
  setProfile: (user: {
    id: string;
    username: string;
    email: string;
    role: "student" | "admin";
    isApproved: boolean;
  }) => void;
  clearAuth: () => void;
  setLastPath: (path: string) => void;
}
