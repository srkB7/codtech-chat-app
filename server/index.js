const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// --- BACKEND LOGIC ---
io.on("connection", (socket) => {
  console.log("✅ A user connected");
  socket.broadcast.emit("system message", "A new user has joined the chat.");
  socket.on("chat message", (msg) => {
    io.emit("chat message", msg);
  });
  socket.on("disconnect", () => {
    console.log("❌ A user disconnected");
    io.emit("system message", "A user has left the chat.");
  });
});

// --- FRONTEND SERVING ---
const clientPath = path.join(__dirname, "../client");
app.use(express.static(clientPath));
app.get("/", (req, res) => {
  res.sendFile(path.join(clientPath, "index.html"));
});

// --- START SERVER ---
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
