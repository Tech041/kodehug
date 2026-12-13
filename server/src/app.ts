import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./db/db.connections";
import authRouter from "./modules/auth/auth.route";
import { errorMiddleware } from "./common/errorMiddleware";
import config from "../config/default";

const corsOptions = {
  origin: [config.clientUrl, "http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.use(helmet());
app.use("/api/auth", authRouter);
app.use(errorMiddleware);
connectDB();

export default app;
