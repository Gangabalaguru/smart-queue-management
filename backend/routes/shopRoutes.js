import express from "express";
import Shop from "../models/Shop.js";

const router = express.Router();

// ✅ THIS IS IMPORTANT
router.get("/", async (req, res) => {
  try {
    const shops = await Shop.find();
    res.json(shops);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;