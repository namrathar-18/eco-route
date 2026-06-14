import { Router } from "express";
import City from "../models/City.js";
import Trip from "../models/Trip.js";
import { haversineKm } from "../services/distance.js";
import { estimateCO2 } from "../services/climatiq.js";

const r = Router();
r.post("/search", async (req, res) => {
  const { from, to } = req.body || {};
  const [a, b] = await Promise.all([City.findOne({ name: from }), City.findOne({ name: to })]);
  if (!a || !b) return res.status(400).json({ error: "unknown city" });
  const d = haversineKm(a, b);
  const modes = ["flight", "train", "road", "bus"];
  const options = await Promise.all(modes.map((m) => estimateCO2({ mode: m, distance_km: d })));
  await Trip.create({ from, to, mode: "search", co2_kg: 0, distance_km: d });
  res.json({ from: a, to: b, distance_km: d, options });
});
export default r;
