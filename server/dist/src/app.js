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
const errorHandler_1 = __importDefault(require("./common/errorHandler"));
const corsOptions = {
    origin: [default_1.default.clientUrl],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Refresh-Token"],
};
const app = (0, express_1.default)();
app.use((0, cors_1.default)(corsOptions));
app.use(express_1.default.json());
app.use((0, helmet_1.default)());
(0, db_connections_1.connectDB)();
app.set("trust proxy", 1); //this helps the throttling behind proxy like vercel
// health check for my server
app.get("/", (_req, res) => {
    res.status(200).send("Kodehug server is up and running!");
});
// Prevent caching for all API responses
app.use("/api", (req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
});
app.use("/api/auth", auth_route_1.default);
app.use(errorMiddleware_1.errorMiddleware);
// catch all non existing routes
app.use((req, res, next) => {
    const err = new errorHandler_1.default(404, `Route ${req.originalUrl} does not exist`);
    next(err);
});
// global error middleware
app.use(errorMiddleware_1.errorMiddleware);
exports.default = app;
