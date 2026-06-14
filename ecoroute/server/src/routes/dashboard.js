import { Router } from "express";
import Trip from "../models/Trip.js";
const r = Router();
r.get("/summary", async (_, res) => {
  const trips = await Trip.find().sort("-createdAt").limit(200);
  const total = trips.reduce((s,t)=>s+(t.co2_kg||0),0);
  res.json({ total_co2_kg: +total.toFixed(2), trip_count: trips.length, recent: trips.slice(0,20) });
});
export default r;
