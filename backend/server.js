import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import dns from "dns";
import connectDB from "./config/db.js";
import chatRoutes from "./routes/chatRoutes.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

connectDB();

const app = express();

//middleware
app.use(cors());

app.use(express.json());

//Routes
app.use("/api/chat", chatRoutes);

// Health Check
app.get("/", (req, res) => {
  res.send("AI FAQ Assistant Backend is running properly!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
