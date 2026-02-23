const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

/* =======================
   MongoDB Connection
======================= */
mongoose.connect("mongodb://127.0.0.1:27017/queueDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

/* =======================
   Token Schema
======================= */
const TokenSchema = new mongoose.Schema({
  name: String,
  email: String,
  service: String,
  tokenNumber: Number,
  createdAt: { type: Date, default: Date.now }
});

const Token = mongoose.model("Token", TokenSchema);

/* =======================
   Generate Token API
======================= */
app.post("/generate-token", async (req, res) => {
  try {
    const count = await Token.countDocuments();

    const token = new Token({
      ...req.body,
      tokenNumber: count + 1
    });

    await token.save();

    res.json(token);

  } catch (error) {
    console.error("Error saving token:", error);
    res.status(500).json({ error: "Failed to save token" });
  }
});

/* =======================
   Get All Tokens
======================= */
app.get("/tokens", async (req, res) => {
  const tokens = await Token.find();
  res.json(tokens);
});

/* =======================
   SOCKET.IO SETUP
======================= */

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

let currentServing = 1;

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  // Send current queue value when user connects
  socket.emit("queueUpdate", currentServing);

  // Admin triggers next token
  socket.on("nextToken", () => {
  console.log("Next token triggered");   // 👈 ADD THIS
  currentServing++;
  io.emit("queueUpdate", currentServing);
});

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

/* =======================
   Start Server
======================= */
server.listen(5000, () => {
  console.log("Server running on port 5000");
});



app.get("/analytics", async (req, res) => {
  try {
    const tokens = await Token.find();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayTokens = tokens.filter(t =>
      new Date(t.createdAt) >= today
    );

    const totalToday = todayTokens.length;

    // ✅ Service Distribution
    const serviceDistribution = {};
    todayTokens.forEach(t => {
      serviceDistribution[t.service] =
        (serviceDistribution[t.service] || 0) + 1;
    });

    // ✅ Peak Hours Calculation
    const peakHoursMap = {};

    todayTokens.forEach(t => {
      const hour = new Date(t.createdAt).getHours();
      const formattedHour =
        hour > 12 ? `${hour - 12}PM` :
        hour === 12 ? "12PM" :
        `${hour}AM`;

      peakHoursMap[formattedHour] =
        (peakHoursMap[formattedHour] || 0) + 1;
    });

    const peakHours = Object.keys(peakHoursMap).map(hour => ({
      hour,
      tokens: peakHoursMap[hour]
    }));

    res.json({
      totalToday,
      serviceDistribution,
      peakHours   // ✅ Now sending this
    });

  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ error: "Analytics failed" });
  }
});