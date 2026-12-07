// import app from './app.js';

// const PORT = 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });

import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);

import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { Server } from "socket.io";
import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Attach Socket.IO to HTTP server
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5147"
        ],
        credentials: true
    }
});
//check jwt before allowing connection
io.use(socketAuth);

// When frontend connects
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // When frontend disconnects
    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

// Start backend
async function startServer() {
    await connectDB();

    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();