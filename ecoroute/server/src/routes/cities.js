import { Router } from "express";
import City from "../models/City.js";
const r = Router();
r.get("/", async (_, res) => res.json(await City.find().sort("name")));
export default r;
