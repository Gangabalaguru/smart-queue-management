const mongoose = require("mongoose");

const TokenSchema = new mongoose.Schema({
  tokenNumber: Number,
  serviceType: {
    type: String,
    enum: ["hospital", "government", "ration-shop"]
  },
  location: String,
  purpose: String,
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  status: {
    type: String,
    enum: ["waiting", "completed", "cancelled"],
    default: "waiting"
  }
}, { timestamps: true });

module.exports = mongoose.model("Token", TokenSchema);