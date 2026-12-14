import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./db/db.connections";
import authRouter from "./modules/auth/auth.route";
import { errorMiddleware } from "./common/errorMiddleware";
import config from "../config/default";
import ErrorHandler from "./common/errorHandler";

const corsOptions = {
  origin: [config.clientUrl],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Refresh-Token"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.use(helmet());
connectDB();

app.set("trust proxy", 1); //this helps the throttling behind proxy like vercel

// health check for my server
app.get("/", (_req: Request, res: Response) => {
  res.status(200).send("Kodehug server is up and running!");
});

// Prevent caching for all API responses
app.use("/api", (req: Request, res: Response, next: NextFunction) => {
  res.setHeader("Cache-Control", "no-store");
  next();
});

app.use("/api/auth", authRouter);
app.use(errorMiddleware);

// catch all non existing routes
app.use((req: Request, res: Response, next: NextFunction) => {
  const err = new ErrorHandler(404, `Route ${req.originalUrl} does not exist`);
  next(err);
});

// global error middleware
app.use(errorMiddleware);

export default app;
