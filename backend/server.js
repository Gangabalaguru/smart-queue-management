<<<<<<< HEAD
// =======================
// IMPORTS
// =======================
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

// =======================
// DB CONNECTION
// =======================
const connectDB = require("./config/db");
=======
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import adminRoutes from "./routes/adminRoutes.js";
import tokensRoutes from "./routes/tokensRoutes.js";
import tokennoRoutes from "./routes/tokenno.js";

// Load environment variables
dotenv.config();
>>>>>>> 03507cbcbed087a9251c2a0657d3c62f3a813051

// =======================
// ROUTES
// =======================
const authRoutes = require("./routes/authRoutes");
const tokenRoutes = require("./routes/tokenRoutes");
const adminRoutes = require("./routes/adminRoutes");

// =======================
// APP INIT
// =======================
const app = express();
const server = http.createServer(app);

<<<<<<< HEAD
// =======================
// CONNECT DATABASE
// =======================
=======
// Connect to DB
>>>>>>> 03507cbcbed087a9251c2a0657d3c62f3a813051
connectDB();

// =======================
// MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());

<<<<<<< HEAD
// =======================
// ROOT TEST
// =======================
app.get("/", (req, res) => {
  res.send("✅ Backend Running");
});

// =======================
// ROUTES
// =======================
app.use("/api/auth", authRoutes);
app.use("/api/token", tokenRoutes);
//app.use("/api/admin", adminRoutes);

// =======================
// SOCKET.IO
// =======================
=======
// Routes
app.use("/api/tokens", tokensRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tokenno", tokennoRoutes);

// Socket.io
>>>>>>> 03507cbcbed087a9251c2a0657d3c62f3a813051
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);
  });
});

<<<<<<< HEAD
// =======================
// SERVER START
// =======================
const PORT = 5000;

=======
// Start server
const PORT = process.env.PORT || 5000;
>>>>>>> 03507cbcbed087a9251c2a0657d3c62f3a813051
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});