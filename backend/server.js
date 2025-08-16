const express = require("express");
const dotenv = require("dotenv");
const connectionDB = require("./config/db");
const userRoutes = require("./routes/user.routes");
const chatRoutes = require("./routes/chat.routes");
const messageRoutes = require("./routes/message.routes");
const cors = require("cors");

const app = express();
dotenv.config();
connectionDB();

// ✅ Configure CORS for Express (REST APIs)
app.use(cors({
  origin: [
    "http://localhost:3000",            // Local development frontend
    "https://chat-app-ca.netlify.app"   // Deployed frontend
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
  console.log("welcome to chat app");
  res.send("Chat App Backend Running 🚀");
});

// Routes
app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

const port = process.env.PORT || 8001;
const server = app.listen(port, () =>
  console.log("server is running at port =", port)
);

// ✅ Configure Socket.IO with same CORS
const io = require("socket.io")(server, {
    cors: {
      origin: [
        "http://localhost:3000",
        "https://chat-app-ca.netlify.app"
      ],
      methods: ["GET", "POST"],
      credentials: true
    },
  });
  

// ✅ Socket.IO events
io.on("connection", (socket) => {
  console.log("New socket connected:", socket.id);

  socket.on("setup", (userData) => {
    socket.join(userData._id);
    socket.emit("connected");
  });

  socket.on("join chat", (room) => {
    socket.join(room);
    console.log(`User joined room: ${room}`);
  });

  socket.on("new message", (newMessageRec) => {
    const chat = newMessageRec.chat;
    if (!chat.users) return console.log("chat users not defined");

    chat.users.forEach((user) => {
      if (user != newMessageRec.sender._id) {
        socket.in(user).emit("message received", newMessageRec);
      }
    });
  });

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});
