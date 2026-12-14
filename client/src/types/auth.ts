export interface AuthUser {
  id: string;
  username: string;
  email: string;
  role: "student" | "admin";
  isApproved: boolean;
}

export interface RefreshAuthResponse {
  success: true;
  user: AuthUser;
  token: string;
  refreshToken: string;
}

export interface AuthState {
  id: string | null;
  username: string | null;
  email: string | null;
  token: string | null;
  refreshToken: string | null;
  role: "student" | "admin" | null;
  isApproved: boolean;
  setAuth: (user: {
    id: AuthUser["id"];
    username: AuthUser["username"];
    email: AuthUser["email"];
    token: string;
    refreshToken: string;
    role: AuthUser["role"];
    isApproved: AuthUser["isApproved"];
  }) => void;
  setProfile: (user: AuthUser) => void;
  clearAuth: () => void;
  setLastPath: (path: string) => void;
}
