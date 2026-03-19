import mongoose from "mongoose";

const shopSchema = new mongoose.Schema({
  rationNumber: {
    type: String,
    required: true,
    unique: true
  },
  shopName: String,
  district: String,
  taluk: String,
  village: String,
  availableSlots: [String]
});

export default mongoose.model("Shop", shopSchema);