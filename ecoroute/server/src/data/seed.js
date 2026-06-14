import City from "../models/City.js";
import cities from "./cities.json" with { type: "json" };
export async function seedIfEmpty() {
  const n = await City.countDocuments();
  if (n === 0) { await City.insertMany(cities); console.log("Seeded cities:", cities.length); }
}
