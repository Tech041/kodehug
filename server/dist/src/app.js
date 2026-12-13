"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const db_connections_1 = require("./db/db.connections");
const auth_route_1 = __importDefault(require("./modules/auth/auth.route"));
const errorMiddleware_1 = require("./common/errorMiddleware");
const default_1 = __importDefault(require("../config/default"));
const corsOptions = {
    origin: [default_1.default.clientUrl, "http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
};
const app = (0, express_1.default)();
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
app.use("/api/auth", auth_route_1.default);
app.use(errorMiddleware_1.errorMiddleware);
(0, db_connections_1.connectDB)();
exports.default = app;
