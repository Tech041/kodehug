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
    isApproved: boolean;
  };
  token: string;
  refreshToken: string;
};

export type VerifyAuthResponse = {
  success: true;
  user: AuthResponse["user"];
};

export type RefreshAuthResponse = {
  success: true;
  user: AuthResponse["user"];
  token: string;
  refreshToken: string;
};

export type AdminUser = AuthResponse["user"];

export type AdminUsersResponse = {
  success: true;
  users: AdminUser[];
};

export type UpdateApprovalResponse = {
  success: true;
  user: AdminUser;
};

export async function verifyAuthToken(): Promise<VerifyAuthResponse> {
  const { data } = await apiRequest.get<VerifyAuthResponse>("/auth/me");
  return data;
}

export async function listAdminUsers(): Promise<AdminUsersResponse> {
  const { data } =
    await apiRequest.get<AdminUsersResponse>("/auth/admin/users");
  return data;
}

export async function updateUserApproval(
  userId: string,
  isApproved: boolean,
): Promise<UpdateApprovalResponse> {
  const { data } = await apiRequest.patch<UpdateApprovalResponse>(
    `/auth/admin/users/${encodeURIComponent(userId)}/approval`,
    { isApproved },
  );
  return data;
}

export async function logoutUser(): Promise<void> {
  await apiRequest.post("/auth/logout");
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