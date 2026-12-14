import { z } from "zod";
import type { NextFunction, Request, Response } from "express";

export const loginSchema = z.object({
  email: z.email().trim().min(2),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  username: z.string().trim().min(2),
  email: z.email().trim().min(2),
  password: z.string().min(8),
});

export const approvalSchema = z.object({
  isApproved: z.boolean(),
});

export function validateBody(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid request details.",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.body = result.data;
    return next();
  };
}
