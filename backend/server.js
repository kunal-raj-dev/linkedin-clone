import dns from "node:dns";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

if (
  dns.getServers().every((server) => server === "127.0.0.1" || server === "::1")
) {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const app = express();

app.use(cors());
app.use(express.json());
app.use(userRoutes);

app.get("/", (req, res) => {
  res.json({ message: "LinkedIn Clone API is running!" });
});

const PORT = process.env.PORT || 9090;

const start = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error("MONGODB_URI is not defined in environment variables.");
    }

    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
};

start();
