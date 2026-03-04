import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
  tokenNumber: { type: Number, required: true },
  serviceType: { type: String, required: true },
  location: { type: String, required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  purpose: { type: String, required: true },
  status: { type: String, enum: ["pending", "completed"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Token", tokenSchema);