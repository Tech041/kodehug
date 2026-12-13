import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters.").max(72),
});

export const registerSchema = z.object({
  username: z.string().trim().min(2, "Use at least 2 characters.").max(40),
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters.").max(72),
});
