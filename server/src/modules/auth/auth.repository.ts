import bcrypt from "bcryptjs";
import { User } from "./auth.model";
import type { RegisterUserInput } from "./auth.types";

export function findUserByEmail(email: string) {
  return User.findOne({ email }).select("_id").lean();
}

export function findUserById(id: string) {
  return User.findById(id)
    .select("_id username email role isApproved")
    .lean();
}

export function findUserWithPassword(email: string) {
  return User.findOne({ email }).select("+password");
}

export function findUserForRefresh(id: string) {
  return User.findById(id)
    .select("_id username email role isApproved +refreshToken")
    .lean();
}

export function listUsers() {
  return User.find()
    .select("_id username email role isApproved")
    .sort({ username: 1 })
    .lean();
}

export async function saveRefreshToken(userId: string, token: string) {
  const tokenHash = await bcrypt.hash(token, 10);
  return User.updateOne(
    { _id: userId },
    { $set: { refreshToken: tokenHash } },
  );
}

export async function clearRefreshToken(userId: string) {
  return User.updateOne(
    { _id: userId },
    { $set: { refreshToken: null } },
  );
}

export async function updateUserApproval(id: string, isApproved: boolean) {
  return User.findByIdAndUpdate(
    id,
    { $set: { isApproved } },
    { new: true, runValidators: true },
  )
    .select("_id username email role isApproved")
    .lean();
}

export async function createUser(input: RegisterUserInput) {
  const user = new User(input);
  return user.save();
}