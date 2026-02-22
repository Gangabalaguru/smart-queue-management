const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const nodemailer= require("nodemailer");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/queueDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const TokenSchema = new mongoose.Schema({
  name: String,
  email: String,
  service: String,
  tokenNumber: Number,
  createdAt: { type: Date, default: Date.now }
});

const Token = mongoose.model("Token", TokenSchema);

app.post("/generate-token", async (req, res) => {
  try {
    const count = await Token.countDocuments();

    const token = new Token({
      ...req.body,
      tokenNumber: count + 1
    });

    await token.save();

    // ✅ SEND EMAIL HERE
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: req.body.email,
      subject: "Your Token is Generated",
      text: `Your token number is ${token.tokenNumber}.
             You will be notified when your turn approaches.`
    });

    // ✅ THEN SEND RESPONSE
    res.json(token);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error generating token" });
  }
});

app.get("/tokens", async (req, res) => {
  const tokens = await Token.find();
  res.json(tokens);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});