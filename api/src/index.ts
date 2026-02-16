import dotenv from "dotenv";
dotenv.config();
import express, { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import userRouter from "./routes/user.route";
import authRouter from "./routes/auth.route";
import propertyRouter from "./routes/property.route";
import cors, { CorsOptions } from "cors";

// dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const app = express();
app.use(express.json());

const PORT = Number(process.env.PORT) || 3000;

const isProduction = process.env.NODE_ENV === "production";

const frontendEnv = process.env.FRONTEND_URLS || process.env.FRONTEND_URL || "";

const frontendOrigins = frontendEnv
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);

const devOrigin = "http://localhost:5173";

const allowedOrigins = isProduction ? frontendOrigins : [devOrigin];

const allowAllOrigins = isProduction && allowedOrigins.length === 0;

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);

    if (allowAllOrigins) {
      return callback(null, true);
    }

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked : ${origin}`));
  },
  credentials: true,
};
app.use(cors(corsOptions));

app.use("/api/user", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/properties", propertyRouter);

app.use((error: unknown, req: Request, res: Response, next: NextFunction) => {
  const statusCode =
    typeof error === "object" &&
    error &&
    "statusCode" in error &&
    typeof (error as { statusCode?: unknown }).statusCode === "number"
      ? (error as { statusCode: number }).statusCode
      : 500;
  const message =
    typeof error === "object" && error && "message" in error
      ? String((error as { message?: unknown }).message)
      : "Internal Server Error";
  return res.status(statusCode).json({ success: false, statusCode, message });
});

const start = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("Connected to the dataBase");
    app.listen(PORT, () => {
      console.log(`Server is running on port : ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

start();
