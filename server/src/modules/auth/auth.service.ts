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
  createUser,
  findUserByEmail,
  findUserById,
  findUserWithPassword,
} from "./auth.repository";

function createAuthResult(user: {
  id: string;
  username: string;
  email: string;
  role: "student" | "admin";
  isApproved: boolean;
}): AuthResult {
  const token = jwt.sign(
    { id: user.id, role: user.role, isApproved: user.isApproved },
    config.jwtSecret,
    { expiresIn: "1h" },
  );

  return {
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
    token,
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
    return createAuthResult(user);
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

  return createAuthResult(user);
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
  };
}