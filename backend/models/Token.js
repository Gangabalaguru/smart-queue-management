import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
  tokenNumber: Number,
  shopLocation: String,
  timeSlot: String, // ✅ IMPORTANT
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  userName: String,
  userEmail: String,
  status: {
    type: String,
    default: "waiting"
  }
}, { timestamps: true });

export default mongoose.model("Token", tokenSchema);