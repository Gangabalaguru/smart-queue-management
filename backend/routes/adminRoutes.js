import express from "express";
import { registerAdmin, loginAdmin } from "../controllers/adminController.js";
//import { adminProtect } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/admin-register", registerAdmin);
router.post("/admin-login", loginAdmin);



export default router;