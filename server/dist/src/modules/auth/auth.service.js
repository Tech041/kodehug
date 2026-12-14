"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUserService = registerUserService;
exports.loginUserService = loginUserService;
exports.getAuthenticatedUserService = getAuthenticatedUserService;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const default_1 = __importDefault(require("../../../config/default"));
const errorHandler_1 = __importDefault(require("../../common/errorHandler"));
const auth_repository_1 = require("./auth.repository");
function createAuthResult(user) {
    const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role, isApproved: user.isApproved }, default_1.default.jwtSecret, { expiresIn: "1h" });
    return {
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
        },
        token,
    };
}
async function registerUserService(input) {
    if (await (0, auth_repository_1.findUserByEmail)(input.email)) {
        throw new errorHandler_1.default(409, "An account with this email already exists.");
    }
    try {
        const user = await (0, auth_repository_1.createUser)(input);
        return createAuthResult(user);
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
    return createAuthResult(user);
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
    };
}
