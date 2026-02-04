import express from "express";
import { addToWatchlist } from "../controllers/watchlistController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addToWatchlist);

// router.post("/login", login)

// router.post("/logout", logout);

export default router;
