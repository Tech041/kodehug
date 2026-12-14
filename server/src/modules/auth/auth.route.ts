import { Router } from "express";
import {
  currentUserController,
  listUsersController,
  loginUserController,
  logoutUserController,
  refreshAuthController,
  registerUserController,
  updateUserApprovalController,
} from "./auth.controller";
import { authMiddleware } from "./auth.middleware";
import {
  approvalSchema,
  loginSchema,
  registerSchema,
  validateBody,
} from "../../utils/validator";
import { authLimiter } from "../../common/limiters";

const authRouter = Router();

authRouter.post(
  "/register",
  authLimiter,
  validateBody(registerSchema),
  registerUserController,
);
authRouter.post(
  "/login",
  authLimiter,
  validateBody(loginSchema),
  loginUserController,
);
authRouter.post("/refresh", refreshAuthController);
authRouter.post("/logout", logoutUserController);
authRouter.get("/me", authMiddleware(), currentUserController);
authRouter.get("/admin/users", authMiddleware(["admin"]), listUsersController);
authRouter.patch(
  "/admin/users/:id/approval",
  authMiddleware(["admin"]),
  validateBody(approvalSchema),
  updateUserApprovalController,
);

export default authRouter;
