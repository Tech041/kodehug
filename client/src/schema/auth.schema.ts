import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .min(2, "Email must be at least 2 characters long.")
    .max(44, "Email must be at most 254 characters long."),
  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .max(72, "Password must be at most 72 characters long."),
});

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, "Use at least 2 characters.")
    .max(40, "Username must be at most 40 characters long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .min(2, "Email must be at least 2 characters long.")
    .max(44, "Email must be at most 254 characters long."),

  password: z
    .string()
    .min(8, "Use at least 8 characters.")
    .max(72, "Password must be at most 72 characters long."),
});
