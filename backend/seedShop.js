import fs from "fs";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Shop from "./models/Shop.js";

dotenv.config();

// ✅ USE SAME DB CONNECTION
await connectDB();

// Read file
const rawData = JSON.parse(
  fs.readFileSync("./data/shops.json", "utf-8")
);

// Handle array/object
const shopArray = Array.isArray(rawData)
  ? rawData
  : rawData.data || rawData.shops || [];

// Map data
const shops = shopArray.map((shop) => ({
  rationNumber: shop.shop_code,
  shopName: shop.shop_name,
  district: shop.district_name,
  taluk: shop.taluk_name,
  village: shop.village_name,
  availableSlots: ["9AM-10AM", "10AM-11AM", "11AM-12PM"]
}));

const seed = async () => {
  try {
    await Shop.deleteMany();
    await Shop.insertMany(shops);

    console.log(`✅ ${shops.length} Shops Inserted`);
    process.exit();
  } catch (err) {
    console.error(err);
  }
};

seed();