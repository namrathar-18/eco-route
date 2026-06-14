import { Router } from "express";
import { optimizeItinerary } from "../ai/optimizer.js";
const r = Router();
r.post("/", async (req, res) => {
  try { res.json(await optimizeItinerary(req.body)); }
  catch (e) { res.status(500).json({ error: e.message }); }
});
export default r;
