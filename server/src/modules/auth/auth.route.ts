import { Router } from "express";
import {
  currentUserController,
  loginUserController,
  registerUserController,
} from "./auth.controller";
import { authMiddleware } from "./auth.middleware";
import {
  loginSchema,
  registerSchema,
  validateBody,
} from "../../utils/validator";

const authRouter = Router();

authRouter.post(
  "/register",
  validateBody(registerSchema),
  registerUserController,
);
authRouter.post("/login", validateBody(loginSchema), loginUserController);
authRouter.get("/me", authMiddleware(), currentUserController);

export default authRouter;