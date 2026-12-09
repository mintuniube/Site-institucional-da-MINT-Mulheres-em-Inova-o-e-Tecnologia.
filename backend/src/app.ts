import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./env";
import { authRouter } from "./routes/auth";
import { contentRouter } from "./routes/content";
import { vagasRouter } from "./routes/vagas";
import { contactRouter } from "./routes/contact";
import { adminRouter } from "./routes/admin";
import { errorHandler } from "./middleware/errors";

export const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN.split(",").map((o) => o.trim()) }));
app.use(express.json({ limit: "100kb" }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/auth", authRouter);
app.use("/api/contact", contactRouter);
app.use("/api/admin", adminRouter);
app.use("/api/vagas", vagasRouter);
app.use("/api", contentRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Rota não encontrada." });
});
app.use(errorHandler);
