"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentUserController = exports.loginUserController = exports.registerUserController = void 0;
const auth_service_1 = require("./auth.service");
const errorHandler_1 = __importDefault(require("../../common/errorHandler"));
const registerUserController = async (req, res, next) => {
    try {
        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            ...(await (0, auth_service_1.registerUserService)(req.body)),
        });
    }
    catch (error) {
        if (error instanceof errorHandler_1.default) {
            // Service already set a statusCode
            return next(error);
        }
        else {
            // Unexpected plain Error, wrap it
            return next(new errorHandler_1.default(500, error || "Internal Server Error"));
        }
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
        if (error instanceof errorHandler_1.default) {
            // Service already set a statusCode
            return next(error);
        }
        else {
            // Unexpected plain Error, wrap it
            return next(new errorHandler_1.default(500, error || "Internal Server Error"));
        }
    }
};
exports.loginUserController = loginUserController;
const currentUserController = async (req, res, next) => {
    try {
        const authRequest = req;
        const user = await (0, auth_service_1.getAuthenticatedUserService)(authRequest.user.id);
        return res.status(200).json({ success: true, user });
    }
    catch (error) {
        if (error instanceof errorHandler_1.default) {
            return next(error);
        }
        return next(new errorHandler_1.default(500, error instanceof Error ? error.message : "Internal Server Error"));
    }
};
exports.currentUserController = currentUserController;
