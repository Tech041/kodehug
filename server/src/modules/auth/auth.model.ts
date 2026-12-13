import { model, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import type { IUser } from "./auth.types";

const userSchema = new Schema<IUser>({
  username: {
    type: String,
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 40,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: { type: String, required: true, select: false },
  isApproved: { type: Boolean, default: false },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  refreshToken: { type: String, default: null },
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});
export const User = model<IUser>("User", userSchema);
