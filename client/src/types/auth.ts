export interface AuthState {
  id: string | null;
  username: string | null;
  email: string | null;
  token: string | null;
  role: "student" | "admin" | null;
  setAuth: (user: {
    id: string;
    username: string;
    email: string;
    token: string;
    role: "student" | "admin";
  }) => void;
  clearAuth: () => void;
  setLastPath: (path: string) => void;
}
