"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserApprovalController = exports.listUsersController = exports.logoutUserController = exports.refreshAuthController = exports.currentUserController = exports.loginUserController = exports.registerUserController = void 0;
const auth_service_1 = require("./auth.service");
const errorHandler_1 = __importDefault(require("../../common/errorHandler"));
const registerUserController = async (req, res, next) => {
    try {
        const result = await (0, auth_service_1.registerUserService)(req.body);
        return res.status(201).json({
            success: true,
            message: "Account created successfully.",
            user: result.user,
            token: result.token,
            refreshToken: result.refreshToken,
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
        const result = await (0, auth_service_1.loginUserService)(req.body);
        return res.status(200).json({
            success: true,
            message: "Login successful.",
            user: result.user,
            token: result.token,
            refreshToken: result.refreshToken,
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
const refreshAuthController = async (req, res, next) => {
    try {
        const refreshToken = req.get("X-Refresh-Token") ??
            req.get("Authorization")?.replace(/^Bearer\s+/i, "");
        if (!refreshToken) {
            return next(new errorHandler_1.default(401, "Refresh token is missing."));
        }
        const result = await (0, auth_service_1.refreshAuthService)(refreshToken);
        return res.status(200).json({
            success: true,
            user: result.user,
            token: result.token,
            refreshToken: result.refreshToken,
        });
    }
    catch (error) {
        if (error instanceof errorHandler_1.default)
            return next(error);
        return next(new errorHandler_1.default(500, error instanceof Error ? error.message : "Internal Server Error"));
    }
};
exports.refreshAuthController = refreshAuthController;
const logoutUserController = async (req, res, next) => {
    try {
        await (0, auth_service_1.logoutUserService)(req.get("X-Refresh-Token"));
        return res.status(200).json({ success: true, message: "Logged out." });
    }
    catch (error) {
        return next(new errorHandler_1.default(500, error instanceof Error ? error.message : "Internal Server Error"));
    }
};
exports.logoutUserController = logoutUserController;
const listUsersController = async (_req, res, next) => {
    try {
        return res.status(200).json({
            success: true,
            users: await (0, auth_service_1.listUsersService)(),
        });
    }
    catch (error) {
        return next(new errorHandler_1.default(500, error instanceof Error ? error.message : "Internal Server Error"));
    }
};
exports.listUsersController = listUsersController;
const updateUserApprovalController = async (req, res, next) => {
    try {
        return res.status(200).json({
            success: true,
            user: await (0, auth_service_1.updateUserApprovalService)(String(req.params.id), req.body.isApproved),
        });
    }
    catch (error) {
        if (error instanceof errorHandler_1.default)
            return next(error);
        if (typeof error === "object" &&
            error !== null &&
            "name" in error &&
            error.name === "CastError") {
            return next(new errorHandler_1.default(400, "Invalid user ID."));
        }
        return next(new errorHandler_1.default(500, error instanceof Error ? error.message : "Internal Server Error"));
    }
};
exports.updateUserApprovalController = updateUserApprovalController;
