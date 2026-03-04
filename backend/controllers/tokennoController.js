import Token from "../models/tokenno.js";

// @desc Generate token
// @route POST /generate-token
export const generateToken = async (req, res) => {
  const { serviceType, location, purpose } = req.body;
  const userName = req.user.name;
  const userEmail = req.user.email;

  // Auto increment token number for each location
  const lastToken = await Token.find({ serviceType, location }).sort({ tokenNumber: -1 }).limit(1);
  const tokenNumber = lastToken.length > 0 ? lastToken[0].tokenNumber + 1 : 1;

  const token = await Token.create({
    tokenNumber,
    serviceType,
    location,
    userName,
    userEmail,
    purpose,
  });

  res.status(201).json(token);
};

// @desc Get tokens by admin's serviceType & location
// @route GET /admin-tokens
export const getAdminTokens = async (req, res) => {
  const { serviceType, location } = req.admin;
  const tokens = await Token.find({ serviceType, location }).sort({ tokenNumber: 1 });
  res.json(tokens);
};

// @desc Update token status to completed
// @route PUT /token/:id/complete
export const completeToken = async (req, res) => {
  const token = await Token.findById(req.params.id);
  if (!token) return res.status(404).json({ message: "Token not found" });

  token.status = "completed";
  await token.save();
  res.json(token);
};