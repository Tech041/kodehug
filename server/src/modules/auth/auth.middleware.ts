import type { NextFunction, Request, Response } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import ErrorHandler from "../../common/errorHandler";
import config from "../../../config/default";
import { findUserById } from "./auth.repository";

interface DecodedToken {
  id: string;
  isApproved: boolean;
  role: "student" | "admin";
  tokenUse: "access";
}

export function authMiddleware(roles: string[] = []) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new ErrorHandler(401, "No token provided"));
    }

    const token = authHeader.slice("Bearer ".length);
    if (!token) {
      return next(new ErrorHandler(401, "No token provided"));
    }

    let decoded: DecodedToken;
    try {
      const verified = jwt.verify(token, config.jwtSecret);
      if (
        typeof verified === "string" ||
        typeof verified.id !== "string" ||
        (verified.role !== "student" && verified.role !== "admin") ||
        typeof verified.isApproved !== "boolean" ||
        verified.tokenUse !== "access"
      ) {
        return next(new ErrorHandler(401, "Invalid JWT Token"));
      }
      decoded = verified as DecodedToken;
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        return next(new ErrorHandler(401, "Token expired"));
      }
      return next(new ErrorHandler(401, "Invalid JWT Token"));
    }

    if (roles.length) {
      try {
        const user = await findUserById(decoded.id);
        if (!user || !roles.includes(user.role)) {
          return next(new ErrorHandler(403, "Forbidden: insufficient role"));
        }
        decoded.role = user.role;
        decoded.isApproved = user.isApproved;
      } catch (error) {
        return next(error);
      }
    }

    (req as Request & { user: DecodedToken }).user = decoded;
    return next();
  };
}
