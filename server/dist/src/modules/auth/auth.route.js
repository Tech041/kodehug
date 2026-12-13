"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const validator_1 = require("../../utils/validator");
const authRouter = (0, express_1.Router)();
authRouter.post("/register", (0, validator_1.validateBody)(validator_1.registerSchema), auth_controller_1.registerUserController);
authRouter.post("/login", (0, validator_1.validateBody)(validator_1.loginSchema), auth_controller_1.loginUserController);
exports.default = authRouter;
