import { Request, Response, NextFunction } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import ErrorHandler from "../../common/errorHandler";
import config from "../../../config/default";
interface DecodedToken {
  id: string;
  isApproved: boolean;
  role: "student" | "admin";
}

export function authMiddleware(roles: string[] = []) {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new ErrorHandler(401, "No token provided"));
    }
    const token = authHeader.split(" ")[1];

    if (!token) {
      return next(new ErrorHandler(401, "No token provided"));
    }

    try {
      const decoded = jwt.verify(
        token,
        config.jwtSecret,
      ) as DecodedToken;

      //  Role enforcement
      if (roles.length && !roles.includes(decoded.role)) {
        return next(new ErrorHandler(403, "Forbidden: insufficient role"));
      }
      //pass the decoded to req object
      (req as any).user = decoded;

      next();
    } catch (err: any) {
      if (err instanceof TokenExpiredError) {
        return next(new ErrorHandler(401, "Token expired"));
      }
      return next(new ErrorHandler(401, "Invalid JWT Token"));
    }
  };
}
