"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserController = exports.registerUserController = void 0;
const auth_service_1 = require("./auth.service");
const registerUserController = async (req, res, next) => {
    try {
        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            ...(await (0, auth_service_1.registerUserService)(req.body)),
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.registerUserController = registerUserController;
const loginUserController = async (req, res, next) => {
    try {
        return res.status(200).json({
            success: true,
            message: "Login successful.",
            ...(await (0, auth_service_1.loginUserService)(req.body)),
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.loginUserController = loginUserController;
