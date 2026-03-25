import express from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// routes
import authRoutes from "./routes/auth.route.js";
import { initializeSocket } from "./socket/socket.js";

connectDB();

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();
const server = createServer(app);
initializeSocket(server);

app.use(
    cors({
        origin: ["http://10.154.85.42:8081", "http://localhost:8081"],
    }),
);
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hy Ranjan!");
});

app.use("/auth", authRoutes);

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
