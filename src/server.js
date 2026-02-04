import express from "express";
import { config } from "dotenv";
import { connectDB, disconnectDB } from "./config/db.js";

import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";

// for env variables
config();

// Connect to the database
connectDB();

const app = express();

//body parser middleware to parse JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// API Routes
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);
//     res.send({'message': 'Hello, World!'});
// });

const PORT = process.env?.PORT || 5001;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Handling uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("There was an uncaught exception:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// Handling unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("There was an unhandled rejection:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});

// For graceful shutdown
process.on("SIGTERM", async () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(async () => {
    await disconnectDB();
    console.log("HTTP server closed");
  });
});
