"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUserService = registerUserService;
exports.loginUserService = loginUserService;
exports.refreshAuthService = refreshAuthService;
exports.logoutUserService = logoutUserService;
exports.getAuthenticatedUserService = getAuthenticatedUserService;
exports.listUsersService = listUsersService;
exports.updateUserApprovalService = updateUserApprovalService;
const node_crypto_1 = require("node:crypto");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const default_1 = __importDefault(require("../../../config/default"));
const errorHandler_1 = __importDefault(require("../../common/errorHandler"));
const auth_repository_1 = require("./auth.repository");
const REFRESH_TOKEN_USE = "refresh";
function matchesRefreshToken(token, storedValue) {
    if (storedValue === token)
        return true;
    const tokenHash = Buffer.from((0, auth_repository_1.hashRefreshToken)(token), "hex");
    const expectedHash = Buffer.from(storedValue, "hex");
    return (tokenHash.length === expectedHash.length &&
        (0, node_crypto_1.timingSafeEqual)(tokenHash, expectedHash));
}
async function createAuthResult(user) {
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role, isApproved: user.isApproved }, default_1.default.jwtSecret, { expiresIn: "10m" });
    const refreshToken = jsonwebtoken_1.default.sign({ id: user.id, tokenUse: REFRESH_TOKEN_USE }, default_1.default.jwtSecret, { expiresIn: "24h" });
    const result = await (0, auth_repository_1.saveRefreshToken)(user.id, refreshToken);
    if (result.matchedCount !== 1) {
        throw new errorHandler_1.default(401, "Session is no longer valid.");
    }
    return {
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            isApproved: user.isApproved,
        },
        token,
        refreshToken,
    };
}
async function registerUserService(input) {
    if (await (0, auth_repository_1.findUserByEmail)(input.email)) {
        throw new errorHandler_1.default(409, "An account with this email already exists.");
    }
    try {
        const user = await (0, auth_repository_1.createUser)(input);
        return createAuthResult({
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            role: user.role,
            isApproved: user.isApproved,
        });
    }
    catch (error) {
        if (typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === 11000) {
            throw new errorHandler_1.default(409, "An account with this email already exists.");
        }
        throw error;
    }
}
async function loginUserService(input) {
    const user = await (0, auth_repository_1.findUserWithPassword)(input.email);
    if (!user || !(await bcryptjs_1.default.compare(input.password, user.password))) {
        throw new errorHandler_1.default(401, "Invalid email or password.");
    }
    return createAuthResult({
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
    });
}
async function refreshAuthService(refreshToken) {
    let claims;
    try {
        claims = jsonwebtoken_1.default.verify(refreshToken, default_1.default.jwtSecret);
    }
    catch {
        throw new errorHandler_1.default(401, "Refresh token is invalid or expired.");
    }
    if (!claims.id || claims.tokenUse !== REFRESH_TOKEN_USE) {
        throw new errorHandler_1.default(401, "Refresh token is invalid or expired.");
    }
    const user = await (0, auth_repository_1.findUserForRefresh)(claims.id);
    if (!user ||
        !user.refreshToken ||
        !matchesRefreshToken(refreshToken, user.refreshToken)) {
        throw new errorHandler_1.default(401, "Refresh token is invalid or expired.");
    }
    return createAuthResult({
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
    });
}
async function logoutUserService(refreshToken) {
    if (refreshToken) {
        await (0, auth_repository_1.clearRefreshToken)(refreshToken);
    }
}
async function getAuthenticatedUserService(userId) {
    const user = await (0, auth_repository_1.findUserById)(userId);
    if (!user) {
        throw new errorHandler_1.default(401, "Session is no longer valid.");
    }
    return {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
    };
}
async function listUsersService() {
    const users = await (0, auth_repository_1.listUsers)();
    return users.map((user) => ({
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
    }));
}
async function updateUserApprovalService(userId, isApproved) {
    const user = await (0, auth_repository_1.updateUserApproval)(userId, isApproved);
    if (!user) {
        throw new errorHandler_1.default(404, "User not found.");
    }
    return {
        id: user._id.toString(),
        username: user.username,
        email: user.email,
        role: user.role,
        isApproved: user.isApproved,
    };
}
