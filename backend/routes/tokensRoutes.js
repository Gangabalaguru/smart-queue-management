// routes/tokenRoutes.js
import express from "express";
import { createToken, getTokens } from "../controllers/tokensController.js";
import { authenticateUser } from "../middleware/authMiddleware.js"; // named import

const router = express.Router();

// Generate token (user only)
router.post("/generate-token", authenticateUser, createToken);

// Fetch tokens for a location (admin or user)
router.get("/tokens/:serviceType/:location", authenticateUser, getTokens);

export default router;