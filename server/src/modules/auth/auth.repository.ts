import { User } from "./auth.model";
import type { RegisterUserInput } from "./auth.types";

export function findUserByEmail(email: string) {
  return User.findOne({ email }).select("_id").lean();
}

export function findUserWithPassword(email: string) {
  return User.findOne({ email }).select("+password");
}

export async function createUser(input: RegisterUserInput) {
  const user = new User(input);
  return user.save();
}