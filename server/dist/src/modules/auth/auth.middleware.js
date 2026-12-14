"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importStar(require("jsonwebtoken"));
const errorHandler_1 = __importDefault(require("../../common/errorHandler"));
const default_1 = __importDefault(require("../../../config/default"));
const auth_repository_1 = require("./auth.repository");
function authMiddleware(roles = []) {
    return async (req, _res, next) => {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return next(new errorHandler_1.default(401, "No token provided"));
        }
        const token = authHeader.slice("Bearer ".length);
        if (!token) {
            return next(new errorHandler_1.default(401, "No token provided"));
        }
        let decoded;
        try {
            const verified = jsonwebtoken_1.default.verify(token, default_1.default.jwtSecret);
            if (typeof verified === "string" ||
                typeof verified.id !== "string" ||
                (verified.role !== "student" && verified.role !== "admin") ||
                typeof verified.isApproved !== "boolean" ||
                verified.tokenUse !== "access") {
                return next(new errorHandler_1.default(401, "Invalid JWT Token"));
            }
            decoded = verified;
        }
        catch (error) {
            if (error instanceof jsonwebtoken_1.TokenExpiredError) {
                return next(new errorHandler_1.default(401, "Token expired"));
            }
            return next(new errorHandler_1.default(401, "Invalid JWT Token"));
        }
        if (roles.length) {
            try {
                const user = await (0, auth_repository_1.findUserById)(decoded.id);
                if (!user || !roles.includes(user.role)) {
                    return next(new errorHandler_1.default(403, "Forbidden: insufficient role"));
                }
                decoded.role = user.role;
                decoded.isApproved = user.isApproved;
            }
            catch (error) {
                return next(error);
            }
        }
        req.user = decoded;
        return next();
    };
}
