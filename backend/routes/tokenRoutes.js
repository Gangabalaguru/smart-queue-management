const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { generateToken } = require("../controllers/tokenController");

router.post("/generate-token", authMiddleware, generateToken);

module.exports = router;