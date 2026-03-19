import express from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { generateToken, getQueueStatus, getUserHistory,cancelToken } from "../controllers/tokenController.js";


const router = express.Router();

router.post("/generate-token", authenticateUser, generateToken);
router.get("/queue-status", authenticateUser, getQueueStatus);
router.get("/user-history", authenticateUser, getUserHistory);
router.put("/cancel-token", authenticateUser, cancelToken);
export default router;