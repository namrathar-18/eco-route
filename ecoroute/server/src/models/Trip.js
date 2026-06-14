import mongoose from "mongoose";
const TripSchema = new mongoose.Schema({
  from: String, to: String, mode: String, co2_kg: Number,
  distance_km: Number, createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("Trip", TripSchema);
