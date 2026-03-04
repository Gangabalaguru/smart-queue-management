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

const app = express();
const server = http.createServer(app);

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tokens", tokensRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tokenno", tokennoRoutes);

// Socket.io
const io = new Server(server, {
  cors: { origin: true }
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});