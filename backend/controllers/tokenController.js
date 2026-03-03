const Token = require("../models/Token");

exports.generateToken = async (req, res) => {
  try {
    const { serviceType, location, purpose } = req.body;

    const existing = await Token.findOne({
      user: req.user.id,
      status: "waiting"
    });

    if (existing)
      return res.status(400).json({
        message: "You already have an active token"
      });

    const lastToken = await Token.findOne({
      serviceType,
      location
    }).sort({ tokenNumber: -1 });

    const newTokenNumber = lastToken ? lastToken.tokenNumber + 1 : 1;

    const newToken = new Token({
      tokenNumber: newTokenNumber,
      serviceType,
      location,
      purpose,
      user: req.user.id
    });

    await newToken.save();

    res.status(201).json(newToken);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Token generation failed" });
  }
};