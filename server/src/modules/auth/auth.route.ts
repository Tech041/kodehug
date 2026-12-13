import { Router } from "express";
import {
  loginUserController,
  registerUserController,
} from "./auth.controller";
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

export default authRouter;