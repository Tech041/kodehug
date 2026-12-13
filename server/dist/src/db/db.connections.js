"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const default_1 = __importDefault(require("../../config/default"));
const errorHandler_1 = __importDefault(require("../common/errorHandler"));
const MONGO_URI = default_1.default.dbUri;
let isConnected = false;
const connectDB = async () => {
    if (isConnected)
        return;
    try {
        await mongoose_1.default.connect(MONGO_URI, {
            dbName: "kodehug", // DB name
        });
        isConnected = true;
        console.log("MongoDB connected successfully");
    }
    catch (error) {
        console.error("MongoDB connection error:", error);
        new errorHandler_1.default(500, "Internal server error");
        process.exit(1); // exit process if connection fails
    }
};
exports.connectDB = connectDB;
