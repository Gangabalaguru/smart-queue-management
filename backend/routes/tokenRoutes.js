// routes/tokenRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js"; // named export
import { generateToken } from "../controllers/tokenController.js"; // named export

const router = express.Router();

// Protected route: generate token
router.post("/generate-token", protect, generateToken);

export default router;