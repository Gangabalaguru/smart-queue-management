// models/tokenModels.js
import mongoose from "mongoose";

const { Schema, model } = mongoose;

// Token schema
const tokenSchema = new Schema({
  tokenNumber: { type: Number, required: true }, // auto-increment per location
  serviceType: { type: String, required: true },
  location: { type: String, required: true },
  userName: { type: String, required: true },
  userEmail: { type: String, required: true },
  purpose: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Approved", "Completed"], default: "Pending" },
  createdAt: { type: Date, default: Date.now }
});

// Collections manually created in MongoDB
export const RationShopToken = model("RationShopToken", tokenSchema, "ration_shop_tokens");
export const HospitalToken = model("HospitalToken", tokenSchema, "hospital_tokens");
export const GovernmentToken = model("GovernmentToken", tokenSchema, "government_office_tokens");