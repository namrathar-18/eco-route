import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import cities from "./routes/cities.js";
import routes from "./routes/routes.js";
import optimize from "./routes/optimize.js";
import assistant from "./routes/assistant.js";
import rag from "./routes/rag.js";
import dashboard from "./routes/dashboard.js";
import { seedIfEmpty } from "./data/seed.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.use("/api/cities", cities);
app.use("/api/routes", routes);
app.use("/api/optimize", optimize);
app.use("/api/assistant", assistant);
app.use("/api/rag", rag);
app.use("/api/dashboard", dashboard);

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/ecoroute";

mongoose.connect(MONGO).then(async () => {
  await seedIfEmpty();
  app.listen(PORT, () => console.log(`API on :${PORT}`));
}).catch((e) => {
  console.error("Mongo connect failed:", e.message);
  app.listen(PORT, () => console.log(`API on :${PORT} (no mongo)`));
});
