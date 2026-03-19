import Token from "../models/Token.js";
import { sendTokenEmail, sendCancelEmail } from "../utils/emailService.js";

// ✅ GENERATE TOKEN
export const generateToken = async (req, res) => {
  try {
    const { shopLocation, timeSlot } = req.body;

    console.log("BODY:", req.body); // 🔥 DEBUG

    // ✅ Validation
    if (!shopLocation || !timeSlot) {
      return res.status(400).json({
        message: "Shop and time slot required",
      });
    }

    // ✅ Check existing active token
    const existing = await Token.findOne({
      user: req.user.id,
      status: "waiting",
    });

    if (existing) {
      return res.status(400).json({
        message: "You already have an active token",
      });
    }

    // ✅ Get last token (SLOT-WISE 🔥)
    const lastToken = await Token.findOne({
      shopLocation,
      timeSlot,
      status: "waiting",
    }).sort({ tokenNumber: -1 });

    const tokenNumber = lastToken ? lastToken.tokenNumber + 1 : 1;

    // ✅ Queue details
    const peopleAhead = lastToken ? lastToken.tokenNumber : 0;
    const estimatedTime = peopleAhead * 5;

    // ✅ OPTIONAL: Slot limit (VERY IMPORTANT 🔥)
    const SLOT_LIMIT = 20;

    if (peopleAhead >= SLOT_LIMIT) {
      return res.status(400).json({
        message: "Slot full, please choose another time",
      });
    }

    // ✅ Create token
    const newToken = await Token.create({
      tokenNumber,
      shopLocation,
      timeSlot,
      user: req.user.id,
      userName: req.user.name,
      userEmail: req.user.email,
      status: "waiting",
    });

    // 📩 SEND EMAIL
    await sendTokenEmail(req.user.email, {
      tokenNumber,
      shopLocation,
      timeSlot,
      peopleAhead,
      estimatedTime,
      userName: req.user.name,
    });

    // ✅ RESPONSE
    res.status(201).json({
      message: "Token generated successfully",
      tokenNumber,
      timeSlot,
      peopleAhead,
      estimatedTime,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error generating token",
    });
  }
};



// ✅ QUEUE STATUS
export const getQueueStatus = async (req, res) => {
  try {
    const userToken = await Token.findOne({
      user: req.user.id,
      status: "waiting",
    });

    if (!userToken) {
      return res.json({
        message: "No active token",
        peopleAhead: 0,
      });
    }

    const tokensAhead = await Token.countDocuments({
      shopLocation: userToken.shopLocation,
      timeSlot: userToken.timeSlot, // 🔥 SLOT BASED
      status: "waiting",
      tokenNumber: { $lt: userToken.tokenNumber },
    });

    const nowServingToken = await Token.findOne({
      shopLocation: userToken.shopLocation,
      timeSlot: userToken.timeSlot,
      status: "waiting",
    }).sort({ tokenNumber: 1 });

    res.json({
      shopLocation: userToken.shopLocation,
      timeSlot: userToken.timeSlot,
      yourToken: userToken.tokenNumber,
      nowServing: nowServingToken?.tokenNumber || 0,
      peopleAhead: tokensAhead,
      estimatedTime: tokensAhead * 5,
    });

  } catch (error) {
    res.status(500).json({
      message: "Queue status error",
    });
  }
};



// ✅ HISTORY
export const getUserHistory = async (req, res) => {
  try {
    const tokens = await Token.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(tokens);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching history",
    });
  }
};



// ✅ CANCEL TOKEN
export const cancelToken = async (req, res) => {
  try {
    const token = await Token.findOne({
      user: req.user.id,
      status: "waiting",
    });

    if (!token) {
      return res.status(404).json({
        message: "No active token to cancel",
      });
    }

    // ❌ Update status
    token.status = "cancelled";
    await token.save();

    // 📩 SEND EMAIL
    await sendCancelEmail(req.user.email, {
      tokenNumber: token.tokenNumber,
      shopLocation: token.shopLocation,
      timeSlot: token.timeSlot,
      userName: req.user.name,
    });

    res.json({
      message: "Token cancelled successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error cancelling token",
    });
  }
};