import apiRequest from "../utils/apiRequest";

export type AuthCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = AuthCredentials & {
  username: string;
};

export type AuthResponse = {
  success: true;
  message: string;
  user: {
    id: string;
    username: string;
    email: string;
    role: "student" | "admin";
  };
  token: string;
};

export type VerifyAuthResponse = {
  success: true;
  user: AuthResponse["user"];
};

export async function verifyAuthToken(): Promise<VerifyAuthResponse> {
  const { data } = await apiRequest.get<VerifyAuthResponse>("/auth/me");
  return data;
}

export async function registerUser(
  credentials: RegisterCredentials,
): Promise<AuthResponse> {
  const { data } = await apiRequest.post<AuthResponse>(
    "/auth/register",
    credentials,
  );
  return data;
}

export async function loginUser(
  credentials: AuthCredentials,
): Promise<AuthResponse> {
  const { data } = await apiRequest.post<AuthResponse>(
    "/auth/login",
    credentials,
  );
  return data;
}