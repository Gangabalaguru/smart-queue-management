const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();
const server = http.createServer(app);

// DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use(require("./routes/tokenRoutes"));
// app.use(require("./routes/authRoutes"));
// app.use(require("./routes/adminRoutes"));

// Socket
const io = new Server(server, {
  cors: { origin: true }
});

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);
});

// Start
server.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});