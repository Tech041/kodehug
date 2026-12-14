import { NextFunction, Request, Response } from "express";
import {
  getAuthenticatedUserService,
  loginUserService,
  registerUserService,
} from "./auth.service";
import ErrorHandler from "../../common/errorHandler";

export const registerUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      ...(await registerUserService(req.body)),
    });
  } catch (error) {
    if (error instanceof ErrorHandler) {
      // Service already set a statusCode
      return next(error);
    } else {
      // Unexpected plain Error, wrap it
      return next(new ErrorHandler(500, error || "Internal Server Error"));
    }
  }
};

export const loginUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Login successful.",
      ...(await loginUserService(req.body)),
    });
  } catch (error) {
    if (error instanceof ErrorHandler) {
      // Service already set a statusCode
      return next(error);
    } else {
      // Unexpected plain Error, wrap it
      return next(new ErrorHandler(500, error || "Internal Server Error"));
    }
  }
};

export const currentUserController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authRequest = req as Request & { user: { id: string } };
    const user = await getAuthenticatedUserService(authRequest.user.id);
    return res.status(200).json({ success: true, user });
  } catch (error) {
    if (error instanceof ErrorHandler) {
      return next(error);
    }
    return next(
      new ErrorHandler(
        500,
        error instanceof Error ? error.message : "Internal Server Error",
      ),
    );
  }
};
