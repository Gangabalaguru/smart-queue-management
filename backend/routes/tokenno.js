import express from "express";
import { generateToken, getAdminTokens, completeToken } from "../controllers/tokennoController.js";
import { adminProtect } from "../middleware/adminMiddleware.js";
//import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// User generates token
router.post("/generate-token", adminProtect, generateToken);

// Admin fetches tokens
router.get("/admin-tokens", adminProtect, getAdminTokens);

// Admin completes token
router.put("/token/:id/complete", adminProtect, completeToken);

export default router;