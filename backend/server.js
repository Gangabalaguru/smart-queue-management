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

// =======================
// CONNECT DATABASE
// =======================
connectDB();

// =======================
// MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());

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

// =======================
// SERVER START
// =======================
const PORT = 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});