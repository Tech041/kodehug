import express from "express";
import cors from "cors";
import helmet from "helmet";

const corsOptions = {
  origin: [
    "http://localhost:3000", // dev
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());
app.use(helmet());

export default app;
