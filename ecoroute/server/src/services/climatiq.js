// Stub adapter — replace with real Climatiq API calls.
// Docs: https://www.climatiq.io/docs
import factors from "../data/factors.json" with { type: "json" };
export async function estimateCO2({ mode, distance_km }) {
  const f = factors[mode];
  if (!f) throw new Error("unknown mode " + mode);
  return { mode, distance_km, co2_kg: +(f.kg_per_km * distance_km).toFixed(2), label: f.label };
}
