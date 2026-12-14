"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approvalSchema = exports.registerSchema = exports.loginSchema = void 0;
exports.validateBody = validateBody;
const zod_1 = require("zod");
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.email().trim().min(2),
    password: zod_1.z.string().min(8),
});
exports.registerSchema = zod_1.z.object({
    username: zod_1.z.string().trim().min(2),
    email: zod_1.z.email().trim().min(2),
    password: zod_1.z.string().min(8),
});
exports.approvalSchema = zod_1.z.object({
    isApproved: zod_1.z.boolean(),
});
function validateBody(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.body);
        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Invalid request details.",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }
        req.body = result.data;
        return next();
    };
}
