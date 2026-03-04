// controllers/tokenController.js
import { generateToken, getTokensByLocation } from "../service/tokenService.js";

// POST /generate-token
export const createToken = async (req, res) => {
  const { serviceType, location, purpose } = req.body;
  const { name: userName, email: userEmail } = req.user; // from auth middleware

  if (!serviceType || !location || !purpose) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const token = await generateToken({ serviceType, location, userName, userEmail, purpose });
    res.json({
      tokenNumber: token.tokenNumber,
      location: token.location,
      serviceType: token.serviceType,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /tokens/:serviceType/:location
export const getTokens = async (req, res) => {
  const { serviceType, location } = req.params;
  try {
    const tokens = await getTokensByLocation(serviceType, location);
    res.json(tokens);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};