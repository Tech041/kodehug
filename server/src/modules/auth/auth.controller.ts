import { NextFunction, Request, Response } from "express";
import { loginUserService, registerUserService } from "./auth.service";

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
    return next(error);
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
    return next(error);
  }
};
