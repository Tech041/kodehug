import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../../config/default";
import ErrorHandler from "../../common/errorHandler";
import type {
  AuthResult,
  LoginUserInput,
  RegisterUserInput,
} from "./auth.types";
import {
  clearRefreshToken,
  createUser,
  findUserByEmail,
  findUserById,
  findUserForRefresh,
  findUserWithPassword,
  listUsers,
  saveRefreshToken,
  updateUserApproval,
} from "./auth.repository";

const REFRESH_TOKEN_USE = "refresh";

interface RefreshTokenClaims {
  id: string;
  role: "student" | "admin";
  isApproved: boolean;
  tokenUse: typeof REFRESH_TOKEN_USE;
}

async function createAuthResult(user: {
  id: string;
  username: string;
  email: string;
  role: "student" | "admin";
  isApproved: boolean;
}): Promise<AuthResult> {
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
      isApproved: user.isApproved,
      tokenUse: "access",
    },
    config.jwtSecret,
    { expiresIn: "5m" },
  );
  const refreshToken = jwt.sign(
    {
      id: user.id,
      role: user.role,
      isApproved: user.isApproved,
      tokenUse: REFRESH_TOKEN_USE,
    },
    config.jwtSecret,
    { expiresIn: "24h" },
  );
  const result = await saveRefreshToken(user.id, refreshToken);
  if (result.matchedCount !== 1) {
    throw new ErrorHandler(401, "Session is no longer valid.");
  }

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
    },
    token,
    refreshToken,
  };
}

export async function registerUserService(
  input: RegisterUserInput,
): Promise<AuthResult> {
  if (await findUserByEmail(input.email)) {
    throw new ErrorHandler(409, "An account with this email already exists.");
  }

  try {
    const user = await createUser(input);
    return createAuthResult({
      id: user._id.toString(),
      username: user.username,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      throw new ErrorHandler(409, "An account with this email already exists.");
    }
    throw error;
  }
}

export async function loginUserService(
  input: LoginUserInput,
): Promise<AuthResult> {
  const user = await findUserWithPassword(input.email);
  if (!user || !(await bcrypt.compare(input.password, user.password))) {
    throw new ErrorHandler(401, "Invalid email or password.");
  }

  return createAuthResult({
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    role: user.role,
    isApproved: user.isApproved,
  });
}

export async function refreshAuthService(refreshToken: string) {
  // console.log(`Refresh token: ${refreshToken}`);
  let claims: RefreshTokenClaims;
  try {
    claims = jwt.verify(refreshToken, config.jwtSecret) as typeof claims;
  } catch {
    throw new ErrorHandler(401, "Refresh token is invalid or expired.");
  }

  if (
    !claims.id ||
    (claims.role !== "student" && claims.role !== "admin") ||
    typeof claims.isApproved !== "boolean" ||
    claims.tokenUse !== REFRESH_TOKEN_USE
  ) {
    throw new ErrorHandler(401, "Refresh token is invalid or expired.");
  }

  const user = await findUserForRefresh(claims.id);
  if (
    !user ||
    !user.refreshToken ||
    !(await bcrypt.compare(refreshToken, user.refreshToken))
  ) {
    throw new ErrorHandler(401, "Refresh token is invalid or expired.");
  }

  return createAuthResult({
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    role: user.role,
    isApproved: user.isApproved,
  });
}

export async function logoutUserService(refreshToken?: string) {
  if (!refreshToken) return;

  let claims: { id?: string; tokenUse?: string };
  try {
    const decoded = jwt.verify(refreshToken, config.jwtSecret, {
      ignoreExpiration: true,
    });
    if (typeof decoded === "string") return;
    claims = decoded as typeof claims;
  } catch {
    return;
  }

  if (!claims.id || claims.tokenUse !== REFRESH_TOKEN_USE) return;
  const user = await findUserForRefresh(claims.id);
  if (
    user?.refreshToken &&
    (await bcrypt.compare(refreshToken, user.refreshToken))
  ) {
    await clearRefreshToken(user._id.toString());
  }
}

export async function getAuthenticatedUserService(userId: string) {
  const user = await findUserById(userId);
  if (!user) {
    throw new ErrorHandler(401, "Session is no longer valid.");
  }

  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    role: user.role,
    isApproved: user.isApproved,
  };
}

export async function listUsersService() {
  const users = await listUsers();
  return users.map((user) => ({
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    role: user.role,
    isApproved: user.isApproved,
  }));
}

export async function updateUserApprovalService(
  userId: string,
  isApproved: boolean,
) {
  const user = await updateUserApproval(userId, isApproved);
  if (!user) {
    throw new ErrorHandler(404, "User not found.");
  }

  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    role: user.role,
    isApproved: user.isApproved,
  };
}
