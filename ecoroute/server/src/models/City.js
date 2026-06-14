import mongoose from "mongoose";
const CitySchema = new mongoose.Schema({
  name: String, lat: Number, lng: Number, state: String,
});
export default mongoose.model("City", CitySchema);
